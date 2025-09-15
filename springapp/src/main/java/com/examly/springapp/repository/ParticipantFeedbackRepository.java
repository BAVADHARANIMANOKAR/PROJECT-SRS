package com.examly.springapp.repository;

import com.examly.springapp.model.ParticipantFeedback;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParticipantFeedbackRepository extends JpaRepository<ParticipantFeedback, Long> {
}
