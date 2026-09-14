package com.medicare.repository;

import com.medicare.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, String> {
    List<Doctor> findByMode(String mode);
    List<Doctor> findBySpecialtyId(String specialtyId);
    List<Doctor> findByStatus(String status);
}
