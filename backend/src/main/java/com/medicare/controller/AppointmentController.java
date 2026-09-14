package com.medicare.controller;

import com.medicare.model.Appointment;
import com.medicare.model.Doctor;
import com.medicare.repository.AppointmentRepository;
import com.medicare.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody Appointment appointment) {
        // RULE 1: Slot check — cannot book an already booked slot
        boolean slotBooked = appointmentRepository.existsByDoctorIdAndDateAndTimeAndStatusNot(
                appointment.getDoctorId(), appointment.getDate(), appointment.getTime(), "Cancelled"
        );
        if (slotBooked) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "This slot is no longer available. Please choose another time."
            ));
        }

        // RULE 2: Online and Offline appointments must use different doctors
        Optional<Doctor> doctorOpt = doctorRepository.findById(appointment.getDoctorId());
        if (doctorOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Selected doctor does not exist."
            ));
        }

        Doctor doctor = doctorOpt.get();
        if (!doctor.getMode().equalsIgnoreCase(appointment.getMode())) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "This doctor is unavailable for this appointment mode based on your existing booking."
            ));
        }

        // Generate ID
        String aptId = "APT-" + (10000 + new Random().nextInt(90000));
        appointment.setId(aptId);
        appointment.setDoctorName(doctor.getName());
        appointment.setDoctorAvatar(doctor.getAvatar());
        appointment.setSpecialty(doctor.getSpecialty());
        appointment.setFee(doctor.getFee());
        appointment.setStatus("Upcoming");
        appointment.setCreatedAt(Instant.now().toString());

        if ("ONLINE".equalsIgnoreCase(appointment.getMode())) {
            appointment.setMeetingUrl("https://medicare.telehealth.live/room/" + aptId);
        } else {
            appointment.setClinicAddress(doctor.getClinicAddress());
            appointment.setRoomNo(doctor.getRoomNo() != null ? doctor.getRoomNo() : "Suite 402");
        }

        Appointment saved = appointmentRepository.save(appointment);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "data", saved,
                "message", "Appointment successfully confirmed!"
        ));
    }

    @GetMapping
    public ResponseEntity<?> getAppointments(
            @RequestParam(value = "patientId", required = false) String patientId,
            @RequestParam(value = "doctorId", required = false) String doctorId,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "mode", required = false) String mode) {

        List<Appointment> list = appointmentRepository.findAll();

        if (patientId != null) list.removeIf(a -> !patientId.equals(a.getPatientId()));
        if (doctorId != null) list.removeIf(a -> !doctorId.equals(a.getDoctorId()));
        if (status != null && !status.equalsIgnoreCase("all")) list.removeIf(a -> !status.equalsIgnoreCase(a.getStatus()));
        if (mode != null && !mode.equalsIgnoreCase("all")) list.removeIf(a -> !mode.equalsIgnoreCase(a.getMode()));

        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "data", list));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable("id") String id, @RequestBody Map<String, String> body) {
        return appointmentRepository.findById(id).map(apt -> {
            apt.setStatus(body.getOrDefault("status", apt.getStatus()));
            appointmentRepository.save(apt);
            return ResponseEntity.ok(Map.of("success", true, "data", apt));
        }).orElse(ResponseEntity.notFound().build());
    }
}
