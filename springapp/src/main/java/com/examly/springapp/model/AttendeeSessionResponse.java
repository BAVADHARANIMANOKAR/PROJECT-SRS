package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class AttendeeSessionResponse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to AttendeeEvent (which ties the participant to the event)
    @ManyToOne
    @JoinColumn(name = "attendee_event_id", nullable = false)
    private AttendeeEvent attendeeEvent;

    // Link to session
    @ManyToOne
    @JoinColumn(name = "session_id", nullable = false)
    private Session session;

    // Status of session participation (e.g., JOINED, LEFT, COMPLETED)
    private String status;

    // Timestamp of action
    private LocalDateTime actionTime;

    // Optional: store feedback/response for the session
    @Column(length = 2000)
    private String feedback;

    // Constructors
    public AttendeeSessionResponse() {
    }

    public AttendeeSessionResponse(AttendeeEvent attendeeEvent, Session session, String status) {
        this.attendeeEvent = attendeeEvent;
        this.session = session;
        this.status = status;
        this.actionTime = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public AttendeeEvent getAttendeeEvent() {
        return attendeeEvent;
    }

    public void setAttendeeEvent(AttendeeEvent attendeeEvent) {
        this.attendeeEvent = attendeeEvent;
    }

    public Session getSession() {
        return session;
    }

    public void setSession(Session session) {
        this.session = session;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getActionTime() {
        return actionTime;
    }

    public void setActionTime(LocalDateTime actionTime) {
        this.actionTime = actionTime;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }
}
