package com.medicare.controller;

import com.medicare.model.User;
import com.medicare.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getUsers(@RequestParam(value = "role", required = false) String role) {
        List<User> users = userRepository.findAll();
        if (role != null && !role.equalsIgnoreCase("all")) {
            users = users.stream()
                    .filter(u -> role.equalsIgnoreCase(u.getRole()))
                    .collect(Collectors.toList());
        }
        return ResponseEntity.ok(Map.of("success", true, "count", users.size(), "data", users));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable("id") String id) {
        return userRepository.findById(id)
                .map(u -> ResponseEntity.ok(Map.of("success", true, "data", u)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable("id") String id, @RequestBody Map<String, Object> updates) {
        return userRepository.findById(id).map(u -> {
            if (updates.containsKey("name")) u.setName((String) updates.get("name"));
            if (updates.containsKey("phone")) u.setPhone((String) updates.get("phone"));
            if (updates.containsKey("address")) u.setAddress((String) updates.get("address"));
            if (updates.containsKey("bloodGroup")) u.setBloodGroup((String) updates.get("bloodGroup"));
            if (updates.containsKey("gender")) u.setGender((String) updates.get("gender"));
            if (updates.containsKey("dob")) u.setDob((String) updates.get("dob"));
            userRepository.save(u);
            return ResponseEntity.ok(Map.of("success", true, "data", u, "message", "User updated successfully"));
        }).orElse(ResponseEntity.notFound().build());
    }
}
