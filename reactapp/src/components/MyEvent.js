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

  const [searchKeyword, setSearchKeyword] = useState('');
  const [page, setPage] = useState(0);
  const [size] = useState(5); // items per page
  const [sortBy, setSortBy] = useState('date');
  const [direction, setDirection] = useState('asc');
  const [totalPages, setTotalPages] = useState(0);

  const navigate = useNavigate();

  // Get current attendee username
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const attendeeUsername = user.username || 'guest';

  useEffect(() => {
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.searchEvents({
        keyword: searchKeyword,
        page,
        size,
        sortBy,
        direction
      });
      setEvents(res.data.content || []);
      setTotalPages(res.data.totalPages);
    } catch (e) {
      console.error(e);
      setError(e.response?.data?.message || e.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  fetchEvents();
}, [searchKeyword, page, size, sortBy, direction]); 

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.searchEvents({
        keyword: searchKeyword,
        page,
        size,
        sortBy,
        direction
      });
      setEvents(res.data.content || []);
      setTotalPages(res.data.totalPages);
    } catch (e) {
      console.error(e);
      setError(e.response?.data?.message || e.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(0); // reset to first page
    fetchEvents();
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

        {/* Search & Sort */}
        <div className="search-sort-container">
          <input
            type="text"
            placeholder="Search events..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="date">Date</option>
            <option value="duration">Duration</option>
          </select>

          <select value={direction} onChange={(e) => setDirection(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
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
                    <h3 className="item-title">{event.name}</h3>
                    <div className="item-meta">
                      <span className={`status-badge ${event.active ? 'status-active' : 'status-upcoming'}`}>
                        {event.active ? 'Live' : 'Upcoming'}
                      </span>
                    </div>
                  </div>

                  <p className="item-description">{event.description}</p>

                  <div className="item-stats">
                    <div className="stat-item">⏱️ Duration: {formatDuration(event.duration)}</div>
                    <div className="stat-item">📅 Date: {formatDate(event.date)}</div>
                    <div className="stat-item">🎤 Host: {event.createdBy}</div>
                  </div>

                  <div className="item-actions">
                    <button
                      className="action-btn-small btn-view"
                      onClick={() => navigate(`/events/register/${event.id}`, {
                        state: { event, attendeeUsername }
                      })}
                    >
                      🚀 Register Event
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
              <span>Page {page + 1} of {totalPages}</span>
              <button disabled={page + 1 === totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
