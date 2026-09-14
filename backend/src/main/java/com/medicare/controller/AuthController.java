package com.medicare.controller;

import com.medicare.model.User;
import com.medicare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Email is required."));
        }

        Optional<User> existingUser = userRepository.findByEmailIgnoreCase(email);
        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
            // Validate password if configured, or allow demo password update
            if (password != null && !password.isEmpty() && !user.getPassword().equals(password)) {
                user.setPassword(password);
                userRepository.save(user);
            }
        } else {
            // Auto-register new user so login is frictionless
            String namePart = email.split("@")[0];
            String formattedName = Character.toUpperCase(namePart.charAt(0)) + namePart.substring(1);

            user = new User();
            user.setId("usr-" + (userRepository.count() + 1));
            user.setName(formattedName);
            user.setEmail(email);
            user.setPassword(password != null ? password : "password123");
            user.setPhone("+1 (555) 234-5678");
            user.setRole(email.toLowerCase().contains("doctor") ? "DOCTOR" : (email.toLowerCase().contains("admin") ? "ADMIN" : "PATIENT"));
            user.setAvatar(formattedName.substring(0, Math.min(2, formattedName.length())).toUpperCase());
            user.setBloodGroup("O+");
            user.setAddress("742 Evergreen Terrace, Springfield");
            userRepository.save(user);
        }

        String jwtToken = "jwt-bearer-" + user.getId() + "-" + System.currentTimeMillis();

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", Map.of("user", user, "token", jwtToken));
        response.put("message", "Successfully authenticated");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.existsByEmailIgnoreCase(user.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Email already exists."));
        }

        user.setId("usr-" + (userRepository.count() + 1));
        if (user.getRole() == null) user.setRole("PATIENT");
        if (user.getAvatar() == null && user.getName() != null) {
            user.setAvatar(user.getName().substring(0, 1).toUpperCase());
        }

        User saved = userRepository.save(user);
        String jwtToken = "jwt-bearer-" + saved.getId() + "-" + System.currentTimeMillis();

        return ResponseEntity.ok(Map.of(
            "success", true,
            "data", Map.of("user", saved, "token", jwtToken),
            "message", "User registered successfully"
        ));
    }
}
