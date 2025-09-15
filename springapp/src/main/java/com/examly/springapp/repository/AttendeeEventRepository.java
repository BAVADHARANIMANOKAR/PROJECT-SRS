package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.AttendeeEvent;
import com.examly.springapp.model.Event;

import java.util.List;

public interface AttendeeEventRepository extends JpaRepository<AttendeeEvent, Long> {

    // Find events for a specific attendee filtered by status
    List<AttendeeEvent> findByEventAndAttendeeUsernameAndStatusIn(Event event, String attendeeUsername,
            List<String> statuses);
}
