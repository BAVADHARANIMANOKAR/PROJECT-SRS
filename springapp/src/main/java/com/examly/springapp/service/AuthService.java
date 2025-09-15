package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    /**
     * Register a new user for the event platform.
     * Roles: "ORGANIZER" or "ATTENDEE"
     */
    public Map<String, Object> register(User user) {
        Map<String, Object> response = new HashMap<>();

        // Check if username already exists
        if (userRepository.existsByUsername(user.getUsername())) {
            response.put("success", false);
            response.put("message", "Username already exists");
            return response;
        }

        // Check if email already exists
        if (userRepository.existsByEmail(user.getEmail())) {
            response.put("success", false);
            response.put("message", "Email already exists");
            return response;
        }

        // Validate role
        if (!user.getRole().equals("ORGANIZER") &&
                !user.getRole().equals("ATTENDEE") &&
                !user.getRole().equals("HOST")) {
            response.put("success", false);
            response.put("message", "Role must be either ORGANIZER, ATTENDEE, or HOST");
            return response;
        }

        // Save user (in production, hash the password first)
        user.setCreatedAt(LocalDateTime.now());
        User savedUser = userRepository.save(user);

        response.put("success", true);
        response.put("message", "User registered successfully");
        response.put("user", Map.of(
                "userId", savedUser.getUserId(),
                "username", savedUser.getUsername(),
                "email", savedUser.getEmail(),
                "fullName", savedUser.getFullName(),
                "role", savedUser.getRole()));

        return response;
    }

    /**
     * Login a user to the event platform.
     */
    public Map<String, Object> login(String username, String password) {
        Map<String, Object> response = new HashMap<>();

        Optional<User> userOpt = userRepository.findByUsername(username);

        if (userOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "Invalid username or password");
            return response;
        }

        User user = userOpt.get();

        // In production, use hashed password comparison
        if (!user.getPassword().equals(password)) {
            response.put("success", false);
            response.put("message", "Invalid username or password");
            return response;
        }

        response.put("success", true);
        response.put("message", "Login successful");
        response.put("user", Map.of(
                "userId", user.getUserId(),
                "username", user.getUsername(),
                "email", user.getEmail(),
                "fullName", user.getFullName(),
                "role", user.getRole()));

        return response;
    }

    public Map<String, Object> logout(String username) {
        Map<String, Object> response = new HashMap<>();

        Optional<User> userOpt = userRepository.findByUsername(username);

        if (userOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "User not found");
            return response;
        }

        // In a real system, you would clear the user session or token here
        response.put("success", true);
        response.put("message", "User logged out successfully");
        return response;
    }
}
