package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
public class AttendeeAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long answerId;

    @ManyToOne
    @JoinColumn(name = "participation_id", nullable = false)
    private EventParticipation eventParticipation;

    @ManyToOne
    @JoinColumn(name = "session_id", nullable = false)
    private Session session;

    private String selectedOption;
    private Boolean isCorrect;
    private int marksEarned;

    // ✅ Getters and Setters
    public Long getAnswerId() {
        return answerId;
    }

    public void setAnswerId(Long answerId) {
        this.answerId = answerId;
    }

    public EventParticipation getEventParticipation() {
        return eventParticipation;
    }

    public void setEventParticipation(EventParticipation eventParticipation) {
        this.eventParticipation = eventParticipation;
    }

    public Session getSession() {
        return session;
    }

    public void setSession(Session session) {
        this.session = session;
    }

    public String getSelectedOption() {
        return selectedOption;
    }

    public void setSelectedOption(String selectedOption) {
        this.selectedOption = selectedOption;
    }

    public Boolean getIsCorrect() {
        return isCorrect;
    }

    public void setIsCorrect(Boolean isCorrect) {
        this.isCorrect = isCorrect;
    }

    public int getMarksEarned() {
        return marksEarned;
    }

    public void setMarksEarned(int marksEarned) {
        this.marksEarned = marksEarned;
    }
}
