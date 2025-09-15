// src/components/ViewAnalytics.js
import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell
} from "recharts";
import "../styles/dashboard.css";
import "../styles/resourceLibrary.css";

const COLORS = ["#1845ad", "#23a2f6", "#e94727", "#f09819", "#ffb347"];

export default function ViewAnalytics() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [analytics, setAnalytics] = useState({
    eventParticipation: [],
    resourceUploads: [],
    feedbackSummary: []
  });

  useEffect(() => {
    const fetchStaticData = async () => {
      try {
        setLoading(true);
        setErr("");

        // --- STATIC DATA ---
        const staticData = {
          eventParticipation: [
            { eventName: "Webinar A", participants: 50 },
            { eventName: "Workshop B", participants: 30 },
            { eventName: "Q&A Session C", participants: 20 },
          ],
          resourceUploads: [
            { eventName: "Webinar A", count: 10 },
            { eventName: "Workshop B", count: 5 },
            { eventName: "Q&A Session C", count: 8 },
          ],
          feedbackSummary: [
            { rating: "Excellent", count: 20 },
            { rating: "Good", count: 15 },
            { rating: "Average", count: 5 },
            { rating: "Poor", count: 2 },
          ]
        };

        // simulate API delay
        await new Promise(res => setTimeout(res, 300));
        setAnalytics(staticData);

      } catch (e) {
        setErr("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchStaticData();
  }, []);

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (err) return <div className="error-message">{err}</div>;

  return (
    <div className="resource-library-container">
      <h2 style={{ marginBottom: "20px" }}>Event Analytics Dashboard</h2>

      {/* Event Participation Bar Chart */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Event Participation</h3>
        <BarChart
          width={800}
          height={300}
          data={analytics.eventParticipation}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="eventName" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="participants" fill="#1845ad" />
        </BarChart>
      </div>

      {/* Resource Uploads Pie Chart */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Resources Uploaded per Event</h3>
        <PieChart width={400} height={300}>
          <Pie
            data={analytics.resourceUploads}
            dataKey="count"
            nameKey="eventName"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {analytics.resourceUploads.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Feedback Summary Bar Chart */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Feedback Ratings</h3>
        <BarChart
          width={800}
          height={300}
          data={analytics.feedbackSummary}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="rating" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#e94727" />
        </BarChart>
      </div>
    </div>
  );
}
