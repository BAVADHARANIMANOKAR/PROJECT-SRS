package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.examly.springapp.model.Resource;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    // Optional: find by eventId if needed
}
