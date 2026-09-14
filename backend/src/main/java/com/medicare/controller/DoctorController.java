package com.medicare.controller;

import com.medicare.model.Appointment;
import com.medicare.model.Doctor;
import com.medicare.repository.AppointmentRepository;
import com.medicare.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/doctors")
public class DoctorController {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @GetMapping
    public ResponseEntity<?> getDoctors(
            @RequestParam(value = "specialty", required = false) String specialty,
            @RequestParam(value = "mode", required = false) String mode,
            @RequestParam(value = "search", required = false) String search) {

        List<Doctor> doctors = doctorRepository.findAll();

        if (specialty != null && !specialty.equalsIgnoreCase("all")) {
            doctors = doctors.stream()
                    .filter(d -> specialty.equalsIgnoreCase(d.getSpecialtyId()) || specialty.equalsIgnoreCase(d.getSpecialty()))
                    .collect(Collectors.toList());
        }

        if (mode != null && !mode.equalsIgnoreCase("all")) {
            doctors = doctors.stream()
                    .filter(d -> mode.equalsIgnoreCase(d.getMode()))
                    .collect(Collectors.toList());
        }

        if (search != null && !search.trim().isEmpty()) {
            String q = search.toLowerCase();
            doctors = doctors.stream()
                    .filter(d -> d.getName().toLowerCase().contains(q) ||
                                 d.getSpecialty().toLowerCase().contains(q) ||
                                 (d.getHospital() != null && d.getHospital().toLowerCase().contains(q)))
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(Map.of("success", true, "count", doctors.size(), "data", doctors));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getDoctorById(@PathVariable("id") String id) {
        return doctorRepository.findById(id)
                .map(d -> ResponseEntity.ok(Map.of("success", true, "data", d)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/slots")
    public ResponseEntity<?> getDoctorSlots(
            @PathVariable("id") String id, 
            @RequestParam(value = "date", defaultValue = "2026-09-14") String date) {
        List<String> baseSlots = List.of(
                "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
                "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
                "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
        );

        List<Appointment> bookedAppointments = appointmentRepository.findByDoctorIdAndDateAndStatusNot(id, date, "Cancelled");
        Set<String> bookedTimes = bookedAppointments.stream().map(Appointment::getTime).collect(Collectors.toSet());

        List<Map<String, Object>> slots = baseSlots.stream().map(time -> {
            Map<String, Object> s = new HashMap<>();
            s.put("time", time);
            s.put("isBooked", bookedTimes.contains(time));
            s.put("isAvailable", !bookedTimes.contains(time));
            return s;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(Map.of("success", true, "data", slots));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateDoctorStatus(@PathVariable("id") String id, @RequestBody Map<String, String> body) {
        return doctorRepository.findById(id).map(doc -> {
            doc.setStatus(body.getOrDefault("status", "active"));
            doctorRepository.save(doc);
            return ResponseEntity.ok(Map.of("success", true, "data", doc));
        }).orElse(ResponseEntity.notFound().build());
    }
}
