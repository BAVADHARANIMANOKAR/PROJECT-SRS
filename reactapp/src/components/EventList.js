// src/components/EventList.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../utils/api';
import '../styles/lists.css';
import '../styles/dashboard.css';

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Get current attendee username
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const attendeeUsername = user.username || 'guest';

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.getAvailableEvents();
      console.log('Available events:', res.data); // debug
      setEvents(res.data || []);
    } catch (e) {
      console.error(e);
      setError(e.response?.data?.message || e.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  
  const formatDuration = (minutes) => {
    if (!minutes) return 'N/A';
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes} minutes`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) return <div className="loading">Loading available events...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="dashboard-container">
      <div className="container">
        {/* Header */}
        <div className="welcome-section">
          <div className="welcome-content">
            <h1 className="welcome-title">Upcoming Events</h1>
            <p className="welcome-subtitle">
              Browse and join exciting virtual events happening now.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{events.length}</span>
            <span className="stat-label">Available Events</span>
          </div>
        </div>

        {/* Events List */}
        <div className="list-container">
          <div className="list-header">
            <h2 className="list-title">Events</h2>
            <span className="list-count">{events.length} available</span>
          </div>

          <div className="list-body">
            {events.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎉</div>
                <h3 className="empty-title">No Events Available</h3>
                <p className="empty-description">
                  There are currently no live events. Please check back later or contact the organizer.
                </p>
                <button className="empty-action" onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </button>
              </div>
            ) : (
              events.map((event) => (
                <div key={event.id} className="list-item">
                  <div className="item-header">
                    <h3 className="item-title">{event.title}</h3>
                    <div className="item-meta">
                      <span className={`status-badge ${event.active ? 'status-active' : 'status-upcoming'}`}>
                        {event.active ? 'Live' : 'Upcoming'}
                      </span>
                    </div>
                  </div>

                  <p className="item-description">{event.description}</p>

                  <div className="item-stats">
                    <div className="stat-item">⏱️ Duration: {formatDuration(event.duration)}</div>
                    <div className="stat-item">📅 Date: {formatDate(event.startTime)}</div>
                    <div className="stat-item">🎤 Host: {event.hostName}</div>
                  </div>

                  <div className="item-actions">
                        <button
                            className="action-btn-small btn-view"
                            onClick={() => navigate(`/events/register/${event.id}`, {
                            state: {
                                event, // pass the event object if needed on registration page
                                attendeeUsername
                            }
                            })}
                        >
                            🚀 Register Event
                        </button>
                        </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
