package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.ParticipantFeedback;
import com.examly.springapp.service.ParticipantService;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/participants/events")
public class ParticipantController {

    @Autowired
    private ParticipantService participantService;

    // Get all available events for participants
    @GetMapping
    public ResponseEntity<?> getAvailableEvents() {
        return ResponseEntity.ok(participantService.getAvailableEvents());
    }

    // Register a participant for an event
    @PostMapping("/{eventId}/register")
    public ResponseEntity<?> registerForEvent(@PathVariable Long eventId, @RequestBody Map<String, String> request) {
        String participantUsername = request.get("participantUsername");
        Map<String, Object> response = participantService.registerForEvent(eventId, participantUsername);
        return ResponseEntity.status(201).body(response);
    }

    // Join a session inside an event
    @PostMapping("/{eventId}/sessions/{sessionId}/join")
    public ResponseEntity<?> joinSession(@PathVariable Long eventId,
            @PathVariable Long sessionId,
            @RequestBody Map<String, String> request) {
        String participantUsername = request.get("participantUsername");
        Map<String, Object> response = participantService.joinSession(eventId, sessionId, participantUsername);
        return ResponseEntity.status(201).body(response);
    }

    // Leave an event (mark attendance complete)
    @PostMapping("/{eventId}/leave")
    public ResponseEntity<?> leaveEvent(@PathVariable Long eventId, @RequestBody Map<String, String> request) {
        String participantUsername = request.get("participantUsername");
        Map<String, Object> response = participantService.leaveEvent(eventId, participantUsername);
        return ResponseEntity.ok(response);
    }

    // Submit feedback for an event
    @PostMapping("/{eventId}/feedback")
    public ResponseEntity<?> submitFeedback(@PathVariable Long eventId, @RequestBody ParticipantFeedback feedback) {
        ParticipantFeedback savedFeedback = participantService.submitFeedback(eventId, feedback);
        return ResponseEntity.status(201).body(savedFeedback);
    }

    // View participant's ticket or registration details
    @GetMapping("/{eventId}/ticket")
    public ResponseEntity<?> getTicket(@PathVariable Long eventId, @RequestParam String participantUsername) {
        Map<String, Object> response = participantService.getTicket(eventId, participantUsername);
        return ResponseEntity.ok(response);
    }
}
