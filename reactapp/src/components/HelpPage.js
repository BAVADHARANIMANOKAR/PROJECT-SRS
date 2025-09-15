import React from "react";
import "../styles/help.css"; // Using same style for consistency

const HelpPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Help & Support</h1>
        <div className="auth-form">
          <p>
            Welcome to the Virtual Event Hosting Platform Help Center. Here you
            can find answers to common questions and support resources.
          </p>

          <h3>Getting Started</h3>
          <ul>
            <li>Sign up as an attendee, host, or organizer.</li>
            <li>Create your profile with accurate information.</li>
            <li>Explore events or create your own event.</li>
          </ul>

          <h3>Hosting an Event</h3>
          <ul>
            <li>Go to your dashboard and click "Create Event".</li>
            <li>Fill in the event details, sessions, and timings.</li>
            <li>Manage attendees and check tickets in the dashboard.</li>
          </ul>

          <h3>Attending an Event</h3>
          <ul>
            <li>Browse available events from the events page.</li>
            <li>Purchase tickets or register for free events.</li>
            <li>Access your events from your attendee dashboard.</li>
          </ul>

          <h3>Account & Profile</h3>
          <ul>
            <li>Update your profile information from the Profile page.</li>
            <li>Access settings to change password, notifications, or preferences.</li>
            <li>Sign out securely from the account dropdown in the navbar.</li>
          </ul>

          <h3>Contact Support</h3>
          <p>
            If you need further assistance, contact us at:
            <br />
            <strong>Email:</strong> support@eventplatform.com
            <br />
            <strong>Phone:</strong> +1-234-567-8900
          </p>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
