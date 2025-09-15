package com.examly.springapp.service;

import com.examly.springapp.model.Event;
import com.examly.springapp.model.ParticipantFeedback;
import com.examly.springapp.model.Session;
import com.examly.springapp.repository.EventRepository;
import com.examly.springapp.repository.ParticipantFeedbackRepository;
import com.examly.springapp.repository.SessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class ParticipantService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private ParticipantFeedbackRepository feedbackRepository;

    // Get all available events
    public List<Event> getAvailableEvents() {
        return eventRepository.findByIsActiveTrue();
    }

    // Register participant for an event
    public Map<String, Object> registerForEvent(Long eventId, String participantUsername) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Map<String, Object> response = new HashMap<>();
        response.put("eventId", event.getId());
        response.put("participantUsername", participantUsername);
        response.put("status", "REGISTERED");
        response.put("registrationTime", LocalDateTime.now());
        return response;
    }

    // Join a session inside an event
    public Map<String, Object> joinSession(Long eventId, Long sessionId, String participantUsername) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));

        Map<String, Object> response = new HashMap<>();
        response.put("eventId", event.getId());
        response.put("sessionId", session.getSessionId());
        response.put("participantUsername", participantUsername);
        response.put("status", "JOINED");
        response.put("joinTime", LocalDateTime.now());
        return response;
    }

    // Leave event
    public Map<String, Object> leaveEvent(Long eventId, String participantUsername) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Map<String, Object> response = new HashMap<>();
        response.put("eventId", event.getId());
        response.put("participantUsername", participantUsername);
        response.put("status", "LEFT");
        response.put("leaveTime", LocalDateTime.now());
        return response;
    }

    // Submit feedback
    public ParticipantFeedback submitFeedback(Long eventId, ParticipantFeedback feedback) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        feedback.setEvent(event);
        feedback.setSubmittedAt(LocalDateTime.now());
        return feedbackRepository.save(feedback);
    }

    // Get ticket details
    public Map<String, Object> getTicket(Long eventId, String participantUsername) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        Map<String, Object> ticket = new HashMap<>();
        ticket.put("eventId", event.getId());
        ticket.put("eventTitle", event.getDate());
        ticket.put("participantUsername", participantUsername);
        ticket.put("ticketStatus", "VALID");
        ticket.put("issuedAt", LocalDateTime.now());
        return ticket;
    }

}
