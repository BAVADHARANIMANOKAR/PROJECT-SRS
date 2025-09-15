package com.examly.springapp.repository;

import com.examly.springapp.model.AttendeeAnswer;
import com.examly.springapp.model.EventParticipation;
import com.examly.springapp.model.Session;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendeeAnswerRepository extends JpaRepository<AttendeeAnswer, Long> {

    // Get all answers for a given participation
    List<AttendeeAnswer> findByEventParticipation(EventParticipation participation);

    // Find a specific answer for a given session in a participation
    AttendeeAnswer findByEventParticipationAndSession(EventParticipation participation, Session session);
}
