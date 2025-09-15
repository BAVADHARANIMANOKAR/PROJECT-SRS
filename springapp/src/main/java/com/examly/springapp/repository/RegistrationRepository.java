package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Register;

public interface RegistrationRepository extends JpaRepository<Register, Long> {
    List<Register> findByUsername(String username);

    boolean existsByEventIdAndUsername(Long eventId, String username);

    boolean existsByUsernameAndEventId(String username, Long eventId);
}
