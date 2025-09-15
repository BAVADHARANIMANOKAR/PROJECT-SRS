package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Event;
import com.examly.springapp.model.Session;
import com.examly.springapp.repository.EventRepository;
import com.examly.springapp.repository.SessionRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private SessionRepository sessionRepository;

    /**
     * Create a new virtual event (inactive by default).
     */
    public Event createEvent(Event event) {
        event.setCreatedAt(LocalDateTime.now());
        event.setActive(false); // Events start as draft
        return eventRepository.save(event);
    }

    /**
     * Add a session or activity to an existing event.
     */
    public Session addSession(Long eventId, Session session) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));
        session.setEvent(event);
        return sessionRepository.save(session);
    }

    /**
     * Get all events created by a particular organizer.
     */
    public List<Event> getEventsByOrganizer(String organizerUsername) {
        return eventRepository.findByCreatedBy(organizerUsername);
    }

    /**
     * Activate or deactivate an event (publish or unpublish).
     */
    public Event setEventActiveStatus(Long eventId, boolean isActive) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));
        event.setActive(isActive);
        return eventRepository.save(event);
    }

    public Event save(Event event) {
        return eventRepository.save(event);
    }

    // ===================== Attendee APIs =====================

    /**
     * Fetch all active (available) events.
     */
    public List<Event> getAvailableEvents() {
        return eventRepository.findAll();
    }

    /**
     * Simulate joining an event.
     * (Later you can persist to Participation table if you have one)
     */
    public Map<String, Object> joinEvent(Long eventId, String username) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));
        if (!event.isActive()) {
            throw new IllegalStateException("Event is not active");
        }

        Map<String, Object> result = new HashMap<>();
        result.put("attendeeEventId", event.getId());
        result.put("details", "User " + username + " joined event: " + event.getDate());
        return result;
    }

    /**
     * Simulate leaving an event.
     */
    public Map<String, Object> leaveEvent(Long eventId, String username) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Map<String, Object> result = new HashMap<>();
        result.put("message", "User " + username + " left event: " + event.getDate());
        return result;
    }

    /**
     * Submit feedback for an event.
     */
    public Map<String, Object> submitFeedback(Long eventId, String username, String feedback) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Map<String, Object> result = new HashMap<>();
        result.put("message", "Feedback received from " + username);
        result.put("event", event.getDate());
        result.put("feedback", feedback);
        return result;
    }

    public Map<String, Object> completeEvent(Long participationId) {
        Map<String, Object> response = new HashMap<>();
        response.put("participationId", participationId);
        response.put("status", "completed");
        return response;
    }

    public Map<String, Object> getEventSummary(Long eventId) {
        Map<String, Object> summary = new HashMap<>();
        summary.put("eventId", eventId);
        summary.put("attendeesCount", 100); // dummy value
        summary.put("feedbackScore", 4.7); // dummy value
        return summary;
    }

    public List<Event> getEventsByHost(String hostUsername) {
        return eventRepository.findByCreatedBy(hostUsername);
    }

    public void deleteEvent(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found with id " + eventId));
        eventRepository.delete(event);
    }

    public Page<Event> searchEvents(
            String keyword, int page, int size, String sortBy, String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        if (keyword == null || keyword.isEmpty()) {
            return eventRepository.findAll(pageable);
        }

        return eventRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                keyword, keyword, pageable);
    }

}
