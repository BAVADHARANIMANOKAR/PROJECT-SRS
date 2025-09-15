package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Event;
import com.examly.springapp.model.Session;

import java.util.List;

public interface SessionRepository extends JpaRepository<Session, Long> {

    // Get all sessions belonging to a specific event
    List<Session> findByEvent(Event event);
}
