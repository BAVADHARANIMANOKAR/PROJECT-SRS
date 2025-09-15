package com.examly.springapp.controller;

import org.springframework.data.domain.Page;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Event;
import com.examly.springapp.model.Register;
import com.examly.springapp.repository.EventRepository;
import com.examly.springapp.repository.RegistrationRepository;
import com.examly.springapp.service.EventService;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/events")
public class AttendeeController {

    @Autowired
    private EventService eventService;

    // GET /api/events/available
    @GetMapping("/available")
    public ResponseEntity<List<Event>> getAvailableEvents() {
        List<Event> events = eventService.getAvailableEvents();
        return ResponseEntity.ok(events);
    }

    // POST /api/events/{eventId}/join
    @PostMapping("/{eventId}/join")
    public ResponseEntity<?> joinEvent(@PathVariable Long eventId, @RequestBody Map<String, String> body) {
        String username = body.get("username");
        return ResponseEntity.ok(eventService.joinEvent(eventId, username));
    }

    // POST /api/events/{eventId}/leave
    @PostMapping("/{eventId}/leave")
    public ResponseEntity<?> leaveEvent(@PathVariable Long eventId, @RequestBody Map<String, String> body) {
        String username = body.get("username");
        return ResponseEntity.ok(eventService.leaveEvent(eventId, username));
    }

    // POST /api/events/{eventId}/feedback
    @PostMapping("/{eventId}/feedback")
    public ResponseEntity<?> submitFeedback(@PathVariable Long eventId, @RequestBody Map<String, String> body) {
        String username = body.get("username");
        String feedback = body.get("feedback");
        return ResponseEntity.ok(eventService.submitFeedback(eventId, username, feedback));
    }

    // POST /api/participants/{participationId}/complete
    @PostMapping("/participants/{participationId}/complete")
    public ResponseEntity<?> completeEvent(@PathVariable Long participationId) {
        return ResponseEntity.ok(eventService.completeEvent(participationId));
    }

    // GET /api/events/{eventId}/summary
    @GetMapping("/{eventId}/summary")
    public ResponseEntity<?> getEventSummary(@PathVariable Long eventId) {
        return ResponseEntity.ok(eventService.getEventSummary(eventId));
    }

    // GET /api/events/host/{hostUsername}
    @GetMapping("/host/{hostUsername}")
    public ResponseEntity<List<Event>> getEventsByHost(@PathVariable String hostUsername) {
        return ResponseEntity.ok(eventService.getEventsByHost(hostUsername));
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        System.out.println("Incoming Event: " + event); // ✅ debug log
        Event savedEvent = eventService.createEvent(event);
        return ResponseEntity.ok(savedEvent);
    }

    @DeleteMapping("/{eventId}")
    public ResponseEntity<?> deleteEvent(@PathVariable Long eventId) {
        try {
            eventService.deleteEvent(eventId);
            return ResponseEntity.ok(Map.of("message", "Event deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    // Register for an event
    // Register for an event
    @PostMapping("/{eventId}/register")
    public ResponseEntity<?> registerForEvent(@PathVariable Long eventId, @RequestBody Map<String, String> body) {
        String username = body.get("username");

        Event event = eventRepository.findById(eventId).orElse(null);
        if (event == null) {
            return ResponseEntity.status(404).body(Map.of("message", "Event not found"));
        }

        if (registrationRepository.existsByUsernameAndEventId(username, eventId)) {
            return ResponseEntity.badRequest().body(Map.of("message", "User already registered for this event"));
        }

        // Save registration
        Register reg = new Register();
        reg.setUsername(username);
        reg.setEvent(event);
        registrationRepository.save(reg);

        // Update event count
        event.setRegisteredCount(event.getRegisteredCount() + 1);
        eventRepository.save(event);

        return ResponseEntity.ok(Map.of("message", "Registration successful"));
    }

    // Fetch all events registered by a user
    @GetMapping("/my")
    public List<Event> getMyEvents(@RequestParam String username) {
        List<Event> events = registrationRepository.findByUsername(username)
                .stream()
                .map(Register::getEvent)
                .toList();

        System.out.println("Returning events: " + events); // 👀 check startTime
        return events;
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Event>> searchEvents(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {

        Page<Event> events = eventService.searchEvents(keyword, page, size, sortBy, direction);
        return ResponseEntity.ok(events);
    }

}
