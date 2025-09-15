package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    // Register a new user (Attendee, Organizer, or Host)
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        Map<String, Object> response = authService.register(user);
        if ((Boolean) response.get("success")) {
            return ResponseEntity.status(201).body(response); // Successfully registered
        } else {
            return ResponseEntity.status(400).body(response); // Validation failed
        }
    }

    // Login endpoint for event platform users
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Map<String, Object> response = authService.login(username, password);
        if ((Boolean) response.get("success")) {
            return ResponseEntity.ok(response); // Login success → return token/session
        } else {
            return ResponseEntity.status(401).body(response); // Unauthorized
        }
    }

    // Optional: Logout endpoint
    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        Map<String, Object> response = authService.logout(username);
        return ResponseEntity.ok(response);
    }

}
