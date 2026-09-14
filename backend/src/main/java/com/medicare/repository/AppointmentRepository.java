package com.medicare.repository;

import com.medicare.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, String> {
    List<Appointment> findByPatientId(String patientId);
    List<Appointment> findByDoctorId(String doctorId);
    List<Appointment> findByDoctorIdAndDateAndStatusNot(String doctorId, String date, String status);
    boolean existsByDoctorIdAndDateAndTimeAndStatusNot(String doctorId, String date, String time, String status);
}
