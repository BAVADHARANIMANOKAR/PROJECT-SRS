package com.examly.springapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "event_participation")
public class EventParticipation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long participationId;

    // Each participation belongs to an Event
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "eventId", nullable = false)
    private Event event;

    // Each participation belongs to a Session (optional depending on use case)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sessionId", nullable = false)
    private Session session;

    @Column(nullable = false)
    private String attendeeUsername;

    // Tracks when user joined and left
    private LocalDateTime startTime;
    private LocalDateTime endTime;

    // Engagement metrics
    private Integer score;

    // Participation status (JOINED, LEFT, IN_PROGRESS, COMPLETED, etc.)
    @Column(nullable = false)
    private String status;

    @OneToMany(mappedBy = "eventParticipation", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<SessionFeedback> feedbackList;
}
