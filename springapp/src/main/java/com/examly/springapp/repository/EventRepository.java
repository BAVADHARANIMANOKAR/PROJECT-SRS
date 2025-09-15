package com.examly.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import com.examly.springapp.model.Event;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    // Get all active events
    List<Event> findByIsActiveTrue();

    // Get all published events
    List<Event> findByIsPublishedTrue();

    // Get events created by a specific host
    List<Event> findByHostUsername(String hostUsername);

    // ✅ Add this for EventService.getEventsByOrganizer()
    List<Event> findByCreatedBy(String createdBy);

    Page<Event> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
            String name, String description, Pageable pageable);

    // Pagination + Sorting for all events
    Page<Event> findAll(Pageable pageable);

}
