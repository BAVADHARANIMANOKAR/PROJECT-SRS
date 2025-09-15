package com.examly.springapp.repository;

import com.examly.springapp.model.Event;
import com.examly.springapp.model.EventParticipation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventParticipationRepository extends JpaRepository<EventParticipation, Long> {

    // Find participations by event + attendee + status filter
    List<EventParticipation> findByEventAndAttendeeUsernameAndStatusIn(
            Event event,
            String attendeeUsername,
            List<String> statuses);
}
