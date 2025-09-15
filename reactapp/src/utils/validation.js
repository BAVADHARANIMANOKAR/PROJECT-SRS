// Validate Event details (like conference, webinar, workshop)
export function validateEvent(eventData) {
    const errors = {};

    if (!eventData.title || eventData.title.trim() === "") {
        errors.title = "Event title is required";
    }

    if (!eventData.date || isNaN(new Date(eventData.date).getTime())) {
        errors.date = "Valid event date is required";
    }

    if (!eventData.startTime || !eventData.endTime) {
        errors.time = "Event start and end time are required";
    } else if (new Date(`1970-01-01T${eventData.endTime}`) <= new Date(`1970-01-01T${eventData.startTime}`)) {
        errors.time = "End time must be after start time";
    }

    if (!eventData.host || eventData.host.trim() === "") {
        errors.host = "Event host is required";
    }

    if (!eventData.type || !["conference", "webinar", "workshop", "meetup"].includes(eventData.type)) {
        errors.type = "Event type must be conference, webinar, workshop, or meetup";
    }

    return errors;
}

// Validate Session details (inside an event)
export function validateSession(sessionData) {
    const errors = {};

    if (!sessionData.title || sessionData.title.trim() === "") {
        errors.title = "Session title is required";
    }

    if (!sessionData.speaker || sessionData.speaker.trim() === "") {
        errors.speaker = "Speaker name is required";
    }

    if (!sessionData.startTime || !sessionData.endTime) {
        errors.time = "Session start and end time are required";
    } else if (new Date(`1970-01-01T${sessionData.endTime}`) <= new Date(`1970-01-01T${sessionData.startTime}`)) {
        errors.time = "Session end time must be after start time";
    }

    return errors;
}
