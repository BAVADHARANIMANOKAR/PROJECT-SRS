package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.AttendeeAnswer;
import com.examly.springapp.model.Event;
import com.examly.springapp.model.EventParticipation;
import com.examly.springapp.repository.AttendeeAnswerRepository;
import com.examly.springapp.repository.EventParticipationRepository;
import com.examly.springapp.repository.EventRepository;
import com.examly.springapp.repository.SessionRepository;

import com.examly.springapp.model.Session;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class EventParticipationService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventParticipationRepository eventParticipationRepository;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private AttendeeAnswerRepository attendeeAnswerRepository;

    /**
     * Get all active events for attendees to join.
     */
    public List<Event> getAvailableEvents() {
        return eventRepository.findByIsActiveTrue();
    }

    /**
     * Attendee starts an event participation.
     */
    public Map<String, Object> startEvent(Long eventId, String attendeeUsername) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        if (!event.isActive()) {
            throw new IllegalArgumentException("Event is not active");
        }

        List<EventParticipation> existing = eventParticipationRepository
                .findByEventAndAttendeeUsernameAndStatusIn(event, attendeeUsername,
                        List.of("IN_PROGRESS", "NOT_STARTED"));
        if (!existing.isEmpty()) {
            throw new IllegalArgumentException("You already have an active participation for this event.");
        }

        EventParticipation participation = new EventParticipation();
        participation.setEvent(event);
        participation.setAttendeeUsername(attendeeUsername);
        participation.setStartTime(LocalDateTime.now());
        participation.setStatus("IN_PROGRESS");
        participation = eventParticipationRepository.save(participation);

        List<Session> sessions = sessionRepository.findByEvent(event);
        List<Map<String, Object>> sessionList = new ArrayList<>();

        for (Session s : sessions) {
            Map<String, Object> sMap = new HashMap<>();
            sMap.put("sessionId", s.getSessionId());
            sMap.put("title", s.getTitle());
            sMap.put("description", s.getDescription());
            sMap.put("duration", s.getDuration());
            sMap.put("marks", s.getMarks()); // e.g., points or participation score
            sessionList.add(sMap);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("participationId", participation.getParticipationId());
        response.put("sessions", sessionList);
        return response;
    }

    /**
     * Attendee submits an answer for a session/activity.
     */
    public AttendeeAnswer submitAnswer(Long participationId, Long sessionId, String selectedOption) {
        EventParticipation participation = eventParticipationRepository.findById(participationId)
                .orElseThrow(() -> new IllegalArgumentException("Event participation not found"));

        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));

        AttendeeAnswer existing = attendeeAnswerRepository.findByEventParticipationAndSession(participation, session);
        if (existing != null) {
            throw new IllegalArgumentException("Answer already submitted for this session");
        }

        AttendeeAnswer answer = new AttendeeAnswer();
        answer.setEventParticipation(participation);
        answer.setSession(session);
        answer.setSelectedOption(selectedOption);
        answer.setIsCorrect(selectedOption.equals(session.getCorrectOption()));
        answer.setMarksEarned(answer.getIsCorrect() ? session.getMarks() : 0);

        return attendeeAnswerRepository.save(answer);
    }

    /**
     * Complete the event participation and calculate total score.
     */
    public Map<String, Object> completeEvent(Long participationId) {
        EventParticipation participation = eventParticipationRepository.findById(participationId)
                .orElseThrow(() -> new IllegalArgumentException("Event participation not found"));

        List<AttendeeAnswer> answers = attendeeAnswerRepository.findByEventParticipation(participation);
        int totalScore = answers.stream().mapToInt(AttendeeAnswer::getMarksEarned).sum();

        participation.setEndTime(LocalDateTime.now());
        participation.setStatus("COMPLETED");
        participation.setScore(totalScore);
        eventParticipationRepository.save(participation);

        Map<String, Object> response = new HashMap<>();
        response.put("participationId", participationId);
        response.put("finalScore", totalScore);
        return response;
    }

    /**
     * Get results of attendee participation for an event.
     */
    public Map<String, Object> getResults(Long participationId) {
        EventParticipation participation = eventParticipationRepository.findById(participationId)
                .orElseThrow(() -> new IllegalArgumentException("Event participation not found"));

        Event event = participation.getEvent();
        List<AttendeeAnswer> answers = attendeeAnswerRepository.findByEventParticipation(participation);

        Map<String, Object> result = new HashMap<>();
        result.put("eventTitle", event.getDate());
        result.put("description", event.getDescription());

        int totalScore = answers.stream().mapToInt(AttendeeAnswer::getMarksEarned).sum();
        result.put("score", totalScore);

        List<Map<String, Object>> sessions = new ArrayList<>();
        for (AttendeeAnswer ans : answers) {
            Session s = ans.getSession();
            Map<String, Object> sMap = new HashMap<>();
            sMap.put("sessionId", s.getSessionId());
            sMap.put("title", s.getTitle());
            sMap.put("description", s.getDescription());
            sMap.put("duration", s.getDuration());
            sMap.put("correctOption", s.getCorrectOption());
            sMap.put("marks", s.getMarks());
            sMap.put("selectedOption", ans.getSelectedOption());
            sMap.put("isCorrect", ans.getIsCorrect());
            sMap.put("marksEarned", ans.getMarksEarned());
            sessions.add(sMap);
        }

        result.put("sessions", sessions);
        return result;
    }
}
