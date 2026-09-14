package com.medicare;

import com.medicare.model.Appointment;
import com.medicare.model.Doctor;
import com.medicare.model.User;
import com.medicare.repository.AppointmentRepository;
import com.medicare.repository.DoctorRepository;
import com.medicare.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.Instant;

@SpringBootApplication
public class MedicareApplication {

    public static void main(String[] args) {
        SpringApplication.run(MedicareApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedDatabase(UserRepository userRepo, DoctorRepository docRepo, AppointmentRepository aptRepo) {
        return args -> {
            // Seed Default Users if empty
            if (userRepo.count() == 0) {
                userRepo.save(new User("usr-1", "Alex Johnson", "alex@medicare.com", "patient123", "+1 (555) 234-5678",
                        "PATIENT", "AJ"));
                userRepo.save(new User("usr-2", "Dr. Sarah Wilson", "dr.wilson@medicare.com", "doctor123",
                        "+1 (555) 876-5432", "DOCTOR", "SW"));
                userRepo.save(new User("usr-3", "Dr. Robert Vance", "admin@medicare.com", "admin123",
                        "+1 (555) 999-0000", "ADMIN", "RV"));
            }

            // Seed Default Doctors (Enforcing Business Rule: Online vs Offline Doctor Segregation)
            if (docRepo.count() == 0) {
                docRepo.save(new Doctor("doc-1", "Dr. Sarah Wilson", "MD, FACC - Interventional Cardiologist",
                        "Cardiology", "cardiology", 12, 4.9, 142, 120, "ONLINE", "active",
                        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
                        "Specializing in telemetry cardiovascular health and digital heart monitoring.",
                        "MediCare Telehealth Center", "MediCare Virtual Suite 101"));
                docRepo.save(new Doctor("doc-2", "Dr. Marcus Bennett", "MD, FACS - Clinical Cardiologist", "Cardiology",
                        "cardiology", 16, 4.8, 198, 150, "OFFLINE", "active",
                        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
                        "In-clinic physical cardiac stress testing and echocardiograms.", "St. Luke Memorial Hospital",
                        "Pavilion A, 4th Floor, Suite 402, New York, NY"));
                docRepo.save(new Doctor("doc-3", "Dr. Elena Rostova", "MD - Consultant Dermatologist", "Dermatology",
                        "dermatology", 9, 4.9, 114, 95, "ONLINE", "active",
                        "assets/images/doctor_elena.jpg",
                        "Remote high-resolution tele-dermatology evaluations.", "MediCare Virtual Skin Lab",
                        "MediCare Cloud Suite 204"));
                docRepo.save(new Doctor("doc-4", "Dr. David Kim", "MD - Clinical Dermatologist", "Dermatology",
                        "dermatology", 14, 4.7, 165, 135, "OFFLINE", "active",
                        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
                        "Comprehensive in-clinic skin cancer screenings and physical therapies.",
                        "Downtown Aesthetics & Skin Center", "780 Fifth Avenue, Floor 3, New York, NY"));
                docRepo.save(new Doctor("doc-5", "Dr. Priya Patel", "MD, FAAP - Pediatrician", "Pediatrics",
                        "pediatrics", 10, 4.9, 230, 100, "ONLINE", "active",
                        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
                        "Compassionate pediatric care and newborn telemetry.", "KidsCare Virtual Health Network",
                        "KidsCare Cloud Wing Suite 10"));
                docRepo.save(new Doctor("doc-6", "Dr. James Chen", "MD - Orthopedic Surgeon", "Orthopedics",
                        "orthopedics", 16, 4.8, 185, 160, "OFFLINE", "active",
                        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
                        "Complex joint disorders and physical sports medicine.", "Metropolitan Bone & Joint Center",
                        "450 Lexington Blvd, Wing B, New York, NY"));
            }

            // Seed Initial Appointments if empty
            if (aptRepo.count() == 0) {
                Appointment a1 = new Appointment();
                a1.setId("APT-84920");
                a1.setPatientId("usr-1");
                a1.setPatientName("Alex Johnson");
                a1.setPatientEmail("alex@medicare.com");
                a1.setPatientPhone("+1 (555) 234-5678");
                a1.setDoctorId("doc-1");
                a1.setDoctorName("Dr. Sarah Wilson");
                a1.setDoctorAvatar("https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400");
                a1.setSpecialty("Cardiology");
                a1.setDate("2026-09-18");
                a1.setTime("10:30 AM");
                a1.setMode("ONLINE");
                a1.setStatus("Upcoming");
                a1.setFee(120);
                a1.setNotes("Quarterly cardiovascular telemedicine checkup.");
                a1.setMeetingUrl("https://medicare.telehealth.live/room/APT-84920");
                a1.setCreatedAt(Instant.now().toString());
                aptRepo.save(a1);

                Appointment a2 = new Appointment();
                a2.setId("APT-31945");
                a2.setPatientId("usr-1");
                a2.setPatientName("Alex Johnson");
                a2.setPatientEmail("alex@medicare.com");
                a2.setPatientPhone("+1 (555) 234-5678");
                a2.setDoctorId("doc-2");
                a2.setDoctorName("Dr. Marcus Bennett");
                a2.setDoctorAvatar("https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400");
                a2.setSpecialty("Cardiology");
                a2.setDate("2026-08-22");
                a2.setTime("02:00 PM");
                a2.setMode("OFFLINE");
                a2.setStatus("Completed");
                a2.setFee(150);
                a2.setNotes("Annual resting ECG and blood pressure review.");
                a2.setClinicAddress("Pavilion A, 4th Floor, Suite 402, New York, NY");
                a2.setRoomNo("Suite 402");
                a2.setCreatedAt(Instant.now().minusSeconds(86400 * 20).toString());
                aptRepo.save(a2);

                Appointment a3 = new Appointment();
                a3.setId("APT-55102");
                a3.setPatientId("usr-1");
                a3.setPatientName("Alex Johnson");
                a3.setPatientEmail("alex@medicare.com");
                a3.setPatientPhone("+1 (555) 234-5678");
                a3.setDoctorId("doc-3");
                a3.setDoctorName("Dr. Elena Rostova");
                a3.setDoctorAvatar("assets/images/doctor_elena.jpg");
                a3.setSpecialty("Dermatology");
                a3.setDate("2026-09-21");
                a3.setTime("11:30 AM");
                a3.setMode("ONLINE");
                a3.setStatus("Upcoming");
                a3.setFee(95);
                a3.setNotes("Follow-up skin mole analysis via tele-dermatology.");
                a3.setMeetingUrl("https://medicare.telehealth.live/room/APT-55102");
                a3.setCreatedAt(Instant.now().toString());
                aptRepo.save(a3);
            }
        };
    }
}
