package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "session_participation")
public class SessionParticipation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long participationId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "eventParticipationId", nullable = false)
    private EventParticipation eventParticipation; // 👈 use this instead
    // maps to the attendee's registration

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sessionId", nullable = false)
    private Session session;

    @Column(nullable = false)
    private Boolean attended; // true if attendee joined the session

    @Column
    private Integer engagementScore; // e.g., rating 1-5 or points for participation

    @Column(length = 500)
    private String feedback; // optional attendee feedback
}
