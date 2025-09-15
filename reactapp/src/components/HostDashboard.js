// src/components/HostDashboard.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '../utils/api';

import '../styles/dashboard.css';
import '../styles/lists.css';

export default function HostDashboard({ hostUsername }) {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState('');
    const [stats, setStats] = useState({ total: 0, live: 0, upcoming: 0 });
    const navigate = useNavigate();

    const handleGoLive = (evt) => {
    navigate(`/host/dashboard/go-live/${evt.id}`);
  };


    useEffect(() => {
        const fetchEvents = async () => {
            if (!hostUsername) return;

            try {
                setLoading(true);
                setErr('');
                const res = await api.getEventsByHost(hostUsername);
                const eventList = res.data || [];
                setEvents(eventList);

                // Calculate stats
                const total = eventList.length;
                const live = eventList.filter(ev => ev.status === 'live').length;
                const upcoming = eventList.filter(ev => ev.status === 'upcoming').length;
                setStats({ total, live, upcoming });
            } catch (e) {
                setErr(e.message || 'Failed to load events');
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [hostUsername]);

    const handleCreateEvent = () => navigate('/create-event');
    const handleEditEvent = (eventId) => navigate(`/edit-event/${eventId}`);
    const handleViewAnalytics = (eventId) => navigate(`/event-analytics/${eventId}`);

    if (loading) return <div className="loading">Loading dashboard...</div>;
    if (err) return <div className="error-message">{err}</div>;

    return (
        <div className="dashboard-container">
            <div className="container">
                {/* Welcome */}
                <div className="welcome-section">
                    <div className="welcome-content">
                        <h1 className="welcome-title">Welcome Back, {hostUsername} 🎤</h1>
                        <p className="welcome-subtitle">Host and manage your virtual events with ease.</p>
                        <div className="welcome-actions">
                            <button className="welcome-btn" onClick={handleCreateEvent}>
                                + Create New Event
                            </button>
                            <Link to="/resources" className="welcome-btn">📂 Resource Library</Link>

                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-number">{stats.total}</span>
                        <span className="stat-label">Total Events</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">{stats.live}</span>
                        <span className="stat-label">Live Now</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">{stats.upcoming}</span>
                        <span className="stat-label">Upcoming</span>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <div className="card-icon">🎥</div>
                        <h3 className="card-title">Create New Event</h3>
                        <p className="card-description">Host webinars, workshops, or Q&A sessions.</p>
                        <button className="card-action" onClick={handleCreateEvent}>Create Event</button>
                    </div>

                    <div className="dashboard-card">
                        <div className="card-icon">📊</div>
                        <h3 className="card-title">View Analytics</h3>
                        <p className="card-description">Track attendees, engagement, and feedback.</p>
                        <Link to="/host/dashboard/analytics" className="card-action">View Analytics </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="card-icon">📂</div>
                        <h3 className="card-title">Resource Library</h3>
                        <p className="card-description">Upload and manage event resources.</p>
                        <Link to="/resources" className="card-action">Manage Resources</Link>
                    </div>
                </div>

                {/* Event List */}
                <div className="list-container">
                    <div className="list-header">
                        <h2 className="list-title">My Events</h2>
                        <span className="list-count">{events.length} events</span>
                    </div>

                    <div className="list-body">
                        {events.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">🎥</div>
                                <h3 className="empty-title">No Events Yet</h3>
                                <p className="empty-description">Create your first event and invite participants.</p>
                                <button className="empty-action" onClick={handleCreateEvent}>
                                    Create Your First Event
                                </button>
                            </div>
                        ) : (
                            events.map((ev) => (
                                <div key={ev.eventId} className="list-item">
                                    <div className="item-header">
                                        <h3 className="item-title">{ev.name}</h3>
                                        <div className="item-meta">
                                            <span className={`status-badge status-${ev.status}`}>
                                                {ev.status}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="item-description">{ev.description}</p>

                                    <div className="item-stats">
                                        <div className="stat-item">📅 {new Date(ev.date).toLocaleString()}</div>
                                        <div className="stat-item">👥 {ev.registeredCount || 0} registered</div>

                                    </div>

                                    <div className="item-actions">
                                        <button className="action-btn-small btn-view" onClick={() => handleViewAnalytics(ev.eventId)}>
                                            📊 Analytics
                                        </button>
                                        <button className="action-btn-small btn-edit" onClick={() => handleEditEvent(ev.eventId)}>
                                            ✏️ Edit
                                        </button>
                                        <button className="action-btn-small btn-activate" onClick={(e) => handleGoLive(e)}>
                                        🎬 Go Live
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
