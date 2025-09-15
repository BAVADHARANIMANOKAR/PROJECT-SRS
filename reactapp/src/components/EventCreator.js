import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as api from '../utils/api';
import '../styles/forms.css';

export default function EventCreator() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const isEditing = Boolean(eventId);

  const [event, setEvent] = useState({
    name: '',
    description: '',
    date: '',
    duration: ''
  });
  const [errors, setErrors] = useState({});
  const [savedEventId, setSavedEventId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [session, setSession] = useState({
    title: '',
    speaker: '',
    startTime: '',
    endTime: '',
    type: ''
  });
  const [sessionErrors, setSessionErrors] = useState({});
  const [sessionsAdded, setSessionsAdded] = useState(0);
  const [addedSessions, setAddedSessions] = useState([]);
  const [addingSession, setAddingSession] = useState(false);

  // Organizer details
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const organizerUsername = user.username || 'organizer1';

  useEffect(() => {
    if (isEditing) {
      loadEventForEditing();
    }
}, [eventId, isEditing]);


  const loadEventForEditing = async () => {
    try {
      // const eventResponse = await api.getEventById(eventId);
      // setEvent(eventResponse.data);
      // setSavedEventId(eventId);
    } catch (error) {
      setErrors({ api: 'Failed to load event for editing' });
    }
  };

  const validateEvent = () => {
    const newErrors = {};

    if (!event.name.trim()) {
      newErrors.name = 'Event name is required';
    } else if (event.name.length > 100) {
      newErrors.name = 'Name must be 100 characters or less';
    }

    if (!event.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (event.description.length > 500) {
      newErrors.description = 'Description must be 500 characters or less';
    }

    if (!event.date) {
      newErrors.date = 'Event date is required';
    }

    if (!event.duration) {
      newErrors.duration = 'Duration is required';
    } else {
      const duration = parseInt(event.duration, 10);
      if (isNaN(duration) || duration < 1 || duration > 480) {
        newErrors.duration = 'Duration must be between 1 and 480 minutes';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSession = () => {
    const newErrors = {};

    if (!session.title.trim()) {
      newErrors.title = 'Session title is required';
    }
    if (!session.speaker.trim()) {
      newErrors.speaker = 'Speaker name is required';
    }
    if (!session.startTime || !session.endTime) {
      newErrors.time = 'Start and end time are required';
    }
    if (!session.type.trim()) {
      newErrors.type = 'Session type is required';
    }

    setSessionErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveEvent = async () => {
    if (!validateEvent()) return;

    setSaving(true);
    try {
      const eventData = {
        name: event.name.trim(),
        description: event.description.trim(),
        date: event.date,
        duration: parseInt(event.duration, 10),
        createdBy: organizerUsername
      };

      const res = await api.createEvent(eventData);
      setSavedEventId(res?.data?.eventId);
      setErrors({});

      alert('Event created successfully! You can now add sessions.');
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Failed to create event' });
    } finally {
      setSaving(false);
    }
  };

  const handleAddSession = async () => {
    if (!savedEventId) {
      alert('Please save the event first before adding sessions');
      return;
    }

    if (!validateSession()) return;

    setAddingSession(true);
    try {
      await api.addSessionToEvent(savedEventId, { ...session });

      setSessionsAdded((n) => n + 1);
      setAddedSessions((prev) => [...prev, { ...session }]);

      // Reset form
      setSession({
        title: '',
        speaker: '',
        startTime: '',
        endTime: '',
        type: ''
      });
      setSessionErrors({});
    } catch (err) {
      setSessionErrors({ api: err.response?.data?.message || 'Failed to add session' });
    } finally {
      setAddingSession(false);
    }
  };

  const handlePublishEvent = () => {
    if (sessionsAdded === 0) {
      alert('Please add at least one session before publishing');
      return;
    }

    const confirmPublish = window.confirm(
      `You have created an event with ${sessionsAdded} sessions. Do you want to publish it?`
    );

    if (confirmPublish) {
      navigate('/organizer/dashboard');
    }
  };

  const handleCancel = () => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel? Any unsaved changes will be lost.'
    );

    if (confirmCancel) {
      navigate('/organizer/dashboard');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="container">
        <div className="form-container">
          <div className="form-header">
            <h2 className="form-title">
              {isEditing ? 'Edit Event' : 'Create New Event'}
            </h2>
            <p className="form-subtitle">
              {isEditing
                ? 'Modify event details and sessions'
                : 'Set up your event details and add agenda sessions'}
            </p>
          </div>

          {/* Progress */}
          <div className="form-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: savedEventId ? '100%' : '50%' }}
              ></div>
            </div>
            <p className="progress-text">
              Step {savedEventId ? '2' : '1'} of 2: {savedEventId ? 'Add Sessions' : 'Event Details'}
            </p>
          </div>

          {/* Event Details */}
          <div className="form-section">
            <h3>Event Details</h3>

            {errors.api && <div className="error-message">{errors.api}</div>}

            <div className="form-group">
              <label className="form-label">
                Event Name <span className="required-asterisk">*</span>
              </label>
              <input
                className={`form-input ${errors.name ? 'error' : ''}`}
                type="text"
                value={event.name}
                onChange={(e) => setEvent({ ...event, name: e.target.value })}
                placeholder="Enter event name"
                maxLength={100}
                disabled={saving}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Date <span className="required-asterisk">*</span>
              </label>
              <input
                className={`form-input ${errors.date ? 'error' : ''}`}
                type="date"
                value={event.date}
                onChange={(e) => setEvent({ ...event, date: e.target.value })}
                disabled={saving}
              />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Duration (minutes) <span className="required-asterisk">*</span>
              </label>
              <input
                className={`form-input ${errors.duration ? 'error' : ''}`}
                type="number"
                value={event.duration}
                onChange={(e) => setEvent({ ...event, duration: e.target.value })}
                placeholder="e.g., 120"
                min="1"
                max="480"
                disabled={saving}
              />
              {errors.duration && <span className="form-error">{errors.duration}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Description <span className="required-asterisk">*</span>
              </label>
              <textarea
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                value={event.description}
                onChange={(e) => setEvent({ ...event, description: e.target.value })}
                placeholder="Describe your event"
                maxLength={500}
                rows={4}
                disabled={saving}
              />
              {errors.description && (
                <span className="form-error">{errors.description}</span>
              )}
            </div>

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleCancel} disabled={saving}>
                Cancel
              </button>

              {!savedEventId && (
                <button
                  className="btn btn-primary"
                  onClick={handleSaveEvent}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Event & Add Sessions'}
                </button>
              )}
            </div>
          </div>

          {/* Session Section */}
          {savedEventId && (
            <div className="form-section">
              <div className="section-header">
                <h3>Add Sessions</h3>
                <span className="questions-count">
                  Sessions Added: {sessionsAdded}
                </span>
              </div>

              {sessionErrors.api && (
                <div className="error-message">{sessionErrors.api}</div>
              )}

              <div className="form-group">
                <label className="form-label">
                  Session Title <span className="required-asterisk">*</span>
                </label>
                <input
                  className={`form-input ${sessionErrors.title ? 'error' : ''}`}
                  type="text"
                  value={session.title}
                  onChange={(e) => setSession({ ...session, title: e.target.value })}
                  placeholder="Enter session title"
                  disabled={addingSession}
                />
                {sessionErrors.title && (
                  <span className="form-error">{sessionErrors.title}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Speaker <span className="required-asterisk">*</span>
                </label>
                <input
                  className={`form-input ${sessionErrors.speaker ? 'error' : ''}`}
                  type="text"
                  value={session.speaker}
                  onChange={(e) => setSession({ ...session, speaker: e.target.value })}
                  placeholder="Enter speaker name"
                  disabled={addingSession}
                />
                {sessionErrors.speaker && (
                  <span className="form-error">{sessionErrors.speaker}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    Start Time <span className="required-asterisk">*</span>
                  </label>
                  <input
                    className={`form-input ${sessionErrors.time ? 'error' : ''}`}
                    type="time"
                    value={session.startTime}
                    onChange={(e) => setSession({ ...session, startTime: e.target.value })}
                    disabled={addingSession}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">
                    End Time <span className="required-asterisk">*</span>
                  </label>
                  <input
                    className={`form-input ${sessionErrors.time ? 'error' : ''}`}
                    type="time"
                    value={session.endTime}
                    onChange={(e) => setSession({ ...session, endTime: e.target.value })}
                    disabled={addingSession}
                  />
                  {sessionErrors.time && (
                    <span className="form-error">{sessionErrors.time}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Type <span className="required-asterisk">*</span>
                </label>
                <select
                  className={`form-select ${sessionErrors.type ? 'error' : ''}`}
                  value={session.type}
                  onChange={(e) => setSession({ ...session, type: e.target.value })}
                  disabled={addingSession}
                >
                  <option value="">Select type</option>
                  <option value="Keynote">Keynote</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Networking">Networking</option>
                  <option value="Panel">Panel</option>
                </select>
                {sessionErrors.type && (
                  <span className="form-error">{sessionErrors.type}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  className="btn btn-outline"
                  onClick={handleAddSession}
                  disabled={addingSession}
                >
                  {addingSession ? 'Adding...' : '+ Add Session'}
                </button>

                {sessionsAdded > 0 && (
                  <button className="btn btn-success" onClick={handlePublishEvent}>
                    Publish Event ({sessionsAdded} sessions)
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Preview */}
          {addedSessions.length > 0 && (
            <div className="form-section">
              <h3>Agenda Preview</h3>
              <div className="questions-preview">
                {addedSessions.map((s, i) => (
                  <div key={i} className="question-preview">
                    <div className="question-header">
                      <span className="question-number">Session {i + 1}</span>
                      <span className="question-marks">{s.type}</span>
                    </div>
                    <div className="question-text">{s.title}</div>
                    <div className="question-options">
                      <div>Speaker: {s.speaker}</div>
                      <div>Time: {s.startTime} - {s.endTime}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
