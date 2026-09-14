package com.medicare.controller;

import com.medicare.model.Appointment;
import com.medicare.repository.AppointmentRepository;
import com.medicare.repository.DoctorRepository;
import com.medicare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/v1/admin/analytics")
public class AnalyticsController {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @GetMapping("/summary")
    public ResponseEntity<?> getAnalyticsSummary() {
        long totalDoctors = doctorRepository.count();
        long totalPatients = userRepository.count();
        List<Appointment> appointments = appointmentRepository.findAll();

        long onlineCount = appointments.stream().filter(a -> "ONLINE".equalsIgnoreCase(a.getMode())).count();
        long offlineCount = appointments.stream().filter(a -> "OFFLINE".equalsIgnoreCase(a.getMode())).count();

        long upcomingCount = appointments.stream().filter(a -> "Upcoming".equalsIgnoreCase(a.getStatus())).count();
        long completedCount = appointments.stream().filter(a -> "Completed".equalsIgnoreCase(a.getStatus())).count();
        long cancelledCount = appointments.stream().filter(a -> "Cancelled".equalsIgnoreCase(a.getStatus())).count();
        long noshowCount = appointments.stream().filter(a -> "No-show".equalsIgnoreCase(a.getStatus())).count();

        int totalRevenue = appointments.stream()
                .filter(a -> !"Cancelled".equalsIgnoreCase(a.getStatus()))
                .mapToInt(a -> a.getFee() != null ? a.getFee() : 0)
                .sum();

        int onlineRevenue = appointments.stream()
                .filter(a -> "ONLINE".equalsIgnoreCase(a.getMode()) && !"Cancelled".equalsIgnoreCase(a.getStatus()))
                .mapToInt(a -> a.getFee() != null ? a.getFee() : 0)
                .sum();

        int offlineRevenue = appointments.stream()
                .filter(a -> "OFFLINE".equalsIgnoreCase(a.getMode()) && !"Cancelled".equalsIgnoreCase(a.getStatus()))
                .mapToInt(a -> a.getFee() != null ? a.getFee() : 0)
                .sum();

        Map<String, Object> kpis = new HashMap<>();
        kpis.put("totalDoctors", totalDoctors);
        kpis.put("totalPatients", totalPatients);
        kpis.put("totalAppointments", appointments.size());
        kpis.put("onlineCount", onlineCount);
        kpis.put("offlineCount", offlineCount);
        kpis.put("upcomingCount", upcomingCount);
        kpis.put("completedCount", completedCount);
        kpis.put("cancelledCount", cancelledCount);
        kpis.put("noshowCount", noshowCount);
        kpis.put("totalRevenue", totalRevenue);
        kpis.put("onlineRevenue", onlineRevenue);
        kpis.put("offlineRevenue", offlineRevenue);

        return ResponseEntity.ok(Map.of("success", true, "data", Map.of("kpis", kpis)));
    }
}
