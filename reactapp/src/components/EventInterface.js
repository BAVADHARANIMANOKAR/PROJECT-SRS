import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../utils/api';
import '../styles/exam.css';

export default function EventInterface(props) {
    const locationState = props.location?.state ?? {};
    const { sessions = [], event = {}, participantEventId = '' } = locationState;
    const { participantEventId: idFromUrl } = useParams();
    const eid = participantEventId || idFromUrl || '';
    const navigate = useNavigate();

    const [index, setIndex] = useState(0);
    const [joinedSessions, setJoinedSessions] = useState({});
    const [timeLeft, setTimeLeft] = useState((event.duration || 60) * 60); // fallback 1 hr
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showLeaveModal, setShowLeaveModal] = useState(false);

    const current = sessions[index] || {};

    // Memoized auto-end handler
    const handleAutoEnd = useCallback(async () => {
        setIsSubmitting(true);
        try {
            await api.completeEvent(eid);
            navigate(`/participant/summary/${eid}`);
        } catch (err) {
            console.error('Auto-end failed:', err);
        }
    }, [eid, navigate]);

    // Timer effect (event countdown)
    useEffect(() => {
        if (timeLeft <= 0) {
            handleAutoEnd();
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, handleAutoEnd]);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    const getTimerClass = () => {
        if (timeLeft <= 300) return 'timer-critical'; 
        if (timeLeft <= 900) return 'timer-warning';
        return '';
    };

    const joinSession = async (sessionId) => {
        try {
            await api.joinSession(eid, sessionId);
            setJoinedSessions(prev => ({ ...prev, [sessionId]: true }));
        } catch (err) {
            console.error('Failed to join session:', err);
        }
    };

    const next = () => {
        if (index < sessions.length - 1) setIndex(i => i + 1);
    };

    const prev = () => {
        if (index > 0) setIndex(i => i - 1);
    };

    const goToSession = (sessionIndex) => {
        setIndex(sessionIndex);
    };

    const handleLeaveEvent = () => {
        setShowLeaveModal(true);
    };

    const confirmLeave = async () => {
        setIsSubmitting(true);
        try {
            await api.completeEvent(eid);
            navigate(`/participant/summary/${eid}`);
        } catch (err) {
            console.error('Leave failed:', err);
            setIsSubmitting(false);
            setShowLeaveModal(false);
        }
    };

    if (!current.title) {
        return (
            <div className="event-container">
                <div className="loading">No sessions available</div>
            </div>
        );
    }

    return (
        <div className="event-container">
            {/* Event Header */}
            <div className="event-header">
                <div className="event-info">
                    <h2>{event.title || 'Virtual Event'}</h2>
                    <div className="event-meta">
                        <div className="meta-item">
                            <span>📌</span>
                            <span>Session {index + 1} of {sessions.length}</span>
                        </div>
                        <div className="meta-item">
                            <span>👤</span>
                            <span>{Object.keys(joinedSessions).length} joined</span>
                        </div>
                    </div>
                </div>
                
                <div className={`event-timer ${getTimerClass()}`}>
                    <div className="timer-label">Time Remaining</div>
                    <div className="timer-display">{formatTime(timeLeft)}</div>
                </div>
            </div>

            <div className="event-content">
                {/* Session Panel */}
                <div className="session-panel">
                    <div className="session-header">
                        <div className="session-number">Session {index + 1}</div>
                        <div className="session-title">{current.title}</div>
                    </div>

                    <div className="session-body">
                        <p><b>Speaker:</b> {current.speaker}</p>
                        <p><b>Type:</b> {current.type}</p>
                        <p><b>Time:</b> {current.startTime} - {current.endTime}</p>
                        <p>{current.description}</p>
                        <button 
                            className={`join-btn ${joinedSessions[current.sessionId] ? 'joined' : ''}`} 
                            onClick={() => joinSession(current.sessionId)}
                            disabled={joinedSessions[current.sessionId]}
                        >
                            {joinedSessions[current.sessionId] ? 'Joined' : 'Join Session'}
                        </button>
                    </div>

                    {/* Navigation Controls */}
                    <div className="event-controls">
                        <div className="control-group">
                            <button className="control-btn btn-nav" onClick={prev} disabled={index === 0}>← Previous</button>
                            <button className="control-btn btn-nav" onClick={next} disabled={index === sessions.length - 1}>Next →</button>
                        </div>

                        <button className="control-btn btn-leave" onClick={handleLeaveEvent} disabled={isSubmitting}>
                            {isSubmitting ? 'Leaving...' : 'Leave Event'}
                        </button>
                    </div>
                </div>

                {/* Session Navigation Sidebar */}
                <div className="session-nav">
                    <h3 className="nav-title">Agenda Navigator</h3>
                    <div className="session-palette">
                        {sessions.map((s, i) => (
                            <button
                                key={i}
                                className={`palette-item ${i === index ? 'current' : ''} ${joinedSessions[s.sessionId] ? 'joined' : ''}`}
                                onClick={() => goToSession(i)}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>

                    <div className="palette-legend">
                        <div className="legend-item">
                            <div className="legend-color legend-current"></div>
                            <span>Current</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-color legend-joined"></div>
                            <span>Joined</span>
                        </div>
                        <div className="legend-item">
                            <div className="legend-color legend-unjoined"></div>
                            <span>Not Joined</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Leave Confirmation Modal */}
            {showLeaveModal && (
                <div className="leave-modal-overlay">
                    <div className="leave-modal">
                        <h3>Leave Event?</h3>
                        <p>
                            You have joined {Object.keys(joinedSessions).length} out of {sessions.length} sessions.
                            Are you sure you want to leave the event?
                        </p>
                        <div className="leave-modal-actions">
                            <button className="btn btn-cancel" onClick={() => setShowLeaveModal(false)}>Cancel</button>
                            <button className="btn btn-confirm" onClick={confirmLeave} disabled={isSubmitting}>
                                {isSubmitting ? 'Leaving...' : 'Yes, Leave'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
