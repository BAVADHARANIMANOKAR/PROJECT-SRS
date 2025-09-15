package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.AttendeeEvent;
import com.examly.springapp.model.AttendeeSessionResponse;
import com.examly.springapp.model.Session;

import java.util.List;

public interface AttendeeSessionResponseRepository extends JpaRepository<AttendeeSessionResponse, Long> {

    // Find response for a specific attendee and session
    AttendeeSessionResponse findByAttendeeEventAndSession(AttendeeEvent attendeeEvent, Session session);

    // Get all responses for an attendee in an event
    List<AttendeeSessionResponse> findByAttendeeEvent(AttendeeEvent attendeeEvent);
}
