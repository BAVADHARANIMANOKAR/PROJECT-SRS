import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../utils/api';
import '../styles/dashboard.css';

export default function EventSummary() {
    const { participantEventId } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                setLoading(true);
                setError('');
                const res = await api.getEventSummary(participantEventId);
                setData(res.data);
            } catch (e) {
                setError(e.message || 'Failed to load event summary');
            } finally {
                setLoading(false);
            }
        };
        if (participantEventId) fetchSummary();
    }, [participantEventId]);

    const calculateAttendance = () => {
        if (!data || !data.sessions || data.sessions.length === 0) return 0;
        const attended = data.sessions.filter(s => s.attended).length;
        return Math.round((attended / data.sessions.length) * 100);
    };

    const getBadge = (attendance) => {
        if (attendance >= 90) return { badge: 'Gold', color: '#d69e2e' };
        if (attendance >= 75) return { badge: 'Silver', color: '#718096' };
        if (attendance >= 50) return { badge: 'Bronze', color: '#c05621' };
        return { badge: 'Participant', color: '#4a5568' };
    };

    if (loading) return <div className="loading">Loading event summary...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!data) return <div className="error-message">No summary available</div>;

    const attendance = calculateAttendance();
    const badgeInfo = getBadge(attendance);
    const attendedSessions = data.sessions?.filter(s => s.attended).length || 0;
    const totalSessions = data.sessions?.length || 0;

    return (
        <div className="dashboard-container">
            <div className="container">
                {/* Event Header */}
                <div className="welcome-section">
                    <div className="welcome-content">
                        <h1 className="welcome-title">Event Participation Summary</h1>
                        <h2 className="welcome-subtitle">{data.eventTitle}</h2>
                        <p>{data.description}</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-number">{attendedSessions}/{totalSessions}</span>
                        <span className="stat-label">Sessions Attended</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number" style={{ color: badgeInfo.color }}>
                            {attendance}%
                        </span>
                        <span className="stat-label">Attendance</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number" style={{ color: badgeInfo.color }}>
                            {badgeInfo.badge}
                        </span>
                        <span className="stat-label">Badge Earned</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">{data.engagementScore}</span>
                        <span className="stat-label">Engagement Score</span>
                    </div>
                </div>

                {/* Participation Summary */}
                <div className="dashboard-card">
                    <div className="card-icon">🎉</div>
                    <h3 className="card-title">Participation Highlights</h3>
                    <div className="card-description">
                        <p>You attended <strong>{attendedSessions}</strong> out of <strong>{totalSessions}</strong> sessions.</p>
                        <p>Your attendance rate is <strong>{attendance}%</strong>.</p>
                        <p>Badge Earned: <strong style={{ color: badgeInfo.color }}>{badgeInfo.badge}</strong></p>
                    </div>
                    <div className="form-actions">
                        <button 
                            className="btn btn-primary"
                            onClick={() => navigate('/events')}
                        >
                            Back to Events
                        </button>
                        <button 
                            className="btn btn-secondary"
                            onClick={() => window.print()}
                        >
                            Download Report
                        </button>
                    </div>
                </div>

                {/* Session Analysis */}
                <div className="list-container">
                    <div className="list-header">
                        <h2 className="list-title">Session Analysis</h2>
                        <span className="list-count">{totalSessions} sessions</span>
                    </div>

                    <div className="list-body">
                        {data.sessions && data.sessions.map((s, i) => (
                            <div key={i} className="list-item">
                                <div className="item-header">
                                    <h3 className="item-title">{s.sessionTitle}</h3>
                                    <div className="item-meta">
                                        <span className={`status-badge ${s.attended ? 'status-completed' : 'status-inactive'}`}>
                                            {s.attended ? 'Attended' : 'Missed'}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="item-description">
                                    <strong>Speaker:</strong> {s.speaker}
                                </div>

                                <div className="item-actions">
                                    <div className="action-btn-small" style={{ 
                                        background: s.attended ? '#c6f6d5' : '#fed7d7',
                                        color: s.attended ? '#22543d' : '#742a2a'
                                    }}>
                                        {s.attended ? '✅ Attended' : '❌ Skipped'}
                                    </div>
                                    {s.feedback && (
                                        <div className="action-btn-small" style={{ background: '#ebf8ff', color: '#2a4365' }}>
                                            Feedback: {s.feedback}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
