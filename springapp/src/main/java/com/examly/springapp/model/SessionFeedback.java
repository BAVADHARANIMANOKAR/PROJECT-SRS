package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "session_feedback")
public class SessionFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long feedbackId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "participation_id", nullable = false)
    private EventParticipation eventParticipation;

    @Column(nullable = false)
    private String attendeeUsername;

    @Column(nullable = false)
    private int rating; // e.g., scale 1-5

    @Column(length = 2000)
    private String comments;

    @Column(nullable = false)
    private LocalDateTime submittedAt;

    // Constructors
    public SessionFeedback() {
    }

    public SessionFeedback(EventParticipation eventParticipation, String attendeeUsername, int rating,
            String comments) {
        this.eventParticipation = eventParticipation;
        this.attendeeUsername = attendeeUsername;
        this.rating = rating;
        this.comments = comments;
        this.submittedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getFeedbackId() {
        return feedbackId;
    }

    public void setFeedbackId(Long feedbackId) {
        this.feedbackId = feedbackId;
    }

    public EventParticipation getEventParticipation() {
        return eventParticipation;
    }

    public void setEventParticipation(EventParticipation eventParticipation) {
        this.eventParticipation = eventParticipation;
    }

    public String getAttendeeUsername() {
        return attendeeUsername;
    }

    public void setAttendeeUsername(String attendeeUsername) {
        this.attendeeUsername = attendeeUsername;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}
