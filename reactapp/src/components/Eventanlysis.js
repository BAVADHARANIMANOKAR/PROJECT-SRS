// src/pages/AnalyticsPage.js
import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";
import "../styles/dashboard.css";
import "../styles/resourceLibrary.css";

const COLORS = ["#1845ad", "#23a2f6", "#e94727", "#f09819", "#ffb347"];

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [eventsAnalytics, setEventsAnalytics] = useState([]);

  useEffect(() => {
    const fetchStaticData = async () => {
      setLoading(true);

      // Static data for 3 events
      const staticData = [
        {
          title: "Webinar A",
          participation: [
            { eventName: "Webinar A", participants: 50 },
          ],
          resources: [
            { eventName: "Webinar A", count: 10 },
          ],
          feedback: [
            { rating: "Excellent", count: 10 },
            { rating: "Good", count: 5 },
            { rating: "Average", count: 3 },
            { rating: "Poor", count: 2 },
          ]
        },
        {
          title: "Workshop B",
          participation: [
            { eventName: "Workshop B", participants: 30 },
          ],
          resources: [
            { eventName: "Workshop B", count: 5 },
          ],
          feedback: [
            { rating: "Excellent", count: 8 },
            { rating: "Good", count: 10 },
            { rating: "Average", count: 6 },
            { rating: "Poor", count: 1 },
          ]
        },
        {
          title: "Q&A Session C",
          participation: [
            { eventName: "Q&A Session C", participants: 20 },
          ],
          resources: [
            { eventName: "Q&A Session C", count: 8 },
          ],
          feedback: [
            { rating: "Excellent", count: 5 },
            { rating: "Good", count: 7 },
            { rating: "Average", count: 6 },
            { rating: "Poor", count: 2 },
          ]
        }
      ];

      // simulate delay
      await new Promise(res => setTimeout(res, 300));

      setEventsAnalytics(staticData);
      setLoading(false);
    };

    fetchStaticData();
  }, []);

  if (loading) return <div className="loading">Loading analytics...</div>;

  return (
    <div className="resource-library-container">
      <h2 style={{ marginBottom: "20px" }}>Event Analytics Dashboard</h2>

      {eventsAnalytics.map((eventData, idx) => (
        <div key={idx} style={{ marginBottom: "60px" }}>
          <h3 style={{ marginBottom: "20px" }}>{eventData.title}</h3>

          {/* Participation */}
          <BarChart
            width={600}
            height={250}
            data={eventData.participation}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="eventName" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="participants" fill="#1845ad" />
          </BarChart>

          {/* Resources */}
          <PieChart width={400} height={250} style={{ marginTop: "20px" }}>
            <Pie
              data={eventData.resources}
              dataKey="count"
              nameKey="eventName"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {eventData.resources.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>

          {/* Feedback */}
          <BarChart
            width={600}
            height={250}
            data={eventData.feedback}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            style={{ marginTop: "20px" }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="rating" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#e94727" />
          </BarChart>
        </div>
      ))}
    </div>
  );
}
