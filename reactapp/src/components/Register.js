// src/components/RegistrationPage.js
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import * as api from '../utils/api';
import '../styles/dashboard.css';

export default function RegistrationPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get event and attendee info from navigate state
  const { event, attendeeUsername } = location.state || {};

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!event) {
    return (
      <div className="dashboard-container">
        <h2>No event selected for registration.</h2>
        <button onClick={() => navigate('/events')}>Back to Events</button>
      </div>
    );
  }

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      // ✅ Fix: match backend (expects "username" in body)
      await api.registerForEvent(event.id, attendeeUsername);

      setSuccess('✅ You have successfully registered for the event!');

      // ✅ Redirect after 1.5s so user sees success message
      setTimeout(() => {
        navigate('/attendee/my-events');
      }, 1500);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || '❌ Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="container">
        <h2>Register for Event</h2>
        <div className="card">
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>🎤 Host: {event.hostName}</p>
          <p>⏱️ Duration: {event.duration} minutes</p>
          <p>📅 Date: {new Date(event.startTime).toLocaleDateString()}</p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <button
            className="action-btn-small btn-view"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? '⏳ Registering...' : '🚀 Register'}
          </button>

          <button
            className="action-btn-small btn-view"
            onClick={() => navigate('/events')}
            style={{ marginLeft: '10px', background: '#ccc', color: '#000' }}
          >
            🔙 Back to Events
          </button>
        </div>
      </div>
    </div>
  );
}
