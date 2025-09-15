// src/components/ManageEvent.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../utils/api";
import "../styles/dashboard.css";
import "../styles/lists.css";

export default function ManageEvent() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  // Handlers for actions
  const handleEditEvent = (eventId) => navigate(`/edit-event/${eventId}`);
  const handleViewAnalytics = (eventId) => navigate(`/event-analytics/${eventId}`);
  const handleGoLive = (eventId) => navigate(`/go-live/${eventId}`);

  // Delete handler
const handleDeleteEvent = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this event?");
  if (!confirmDelete) return;

  try {
    setLoading(true);
    await api.deleteEvent(id); 
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  } catch (e) {
    console.error("Error deleting event:", e);
    alert(e.response?.data?.message || e.message || "Failed to delete event");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const hostUsername = storedUser?.username;

    if (!hostUsername) {
      setErr("You must be logged in as a host to view events.");
      setLoading(false);
      return;
    }

    const fetchEvents = async () => {
      try {
        setLoading(true);
        setErr("");
        const res = await api.getEventsByHost(hostUsername);
        setEvents(res.data || []);
      } catch (e) {
        setErr(e.response?.data?.message || e.message || "Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <div className="loading">Loading events...</div>;
  if (err) return <div className="error-message">{err}</div>;

  return (
    <div className="list-container">
      <div className="list-header">
        <h2 className="list-title">Manage Events</h2>
        <span className="list-count">{events.length} events</span>
      </div>

      <div className="list-body">
        {events.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎥</div>
            <h3 className="empty-title">No Events Found</h3>
            <p className="empty-description">
              You can create new events from the dashboard.
            </p>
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
                <button className="action-btn-small btn-activate" onClick={() => handleGoLive(ev.eventId)}>
                  🎬 Go Live
                </button>
                <button
                    className="action-btn-small btn-delete"
                    onClick={() => handleDeleteEvent(ev.id)}
                    >
                    🗑️ Delete
                    </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
