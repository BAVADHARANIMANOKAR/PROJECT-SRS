import React, { useState } from "react";
import "../styles/sittings.css"; 
const SettingsPage = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    darkMode: false,
    language: "English",
    privacy: "Public",
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
    // Here you can call API to save settings
  };

  return (
    <div className="settings-container">
      <div className="settings-card">
        <h1 className="settings-title">General Settings</h1>

        <div className="settings-form">
          <div className="form-group">
            <label>Email Notifications</label>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle("emailNotifications")}
            />
          </div>

          <div className="form-group">
            <label>Dark Mode</label>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle("darkMode")}
            />
          </div>

          <div className="form-group">
            <label>Language</label>
            <select
              name="language"
              value={settings.language}
              onChange={handleChange}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Spanish">Spanish</option>
            </select>
          </div>

          <div className="form-group">
            <label>Privacy</label>
            <select
              name="privacy"
              value={settings.privacy}
              onChange={handleChange}
            >
              <option value="Public">Public</option>
              <option value="Private">Private</option>
              <option value="FriendsOnly">Friends Only</option>
            </select>
          </div>
        </div>

        <div className="settings-footer">
          <button className="save-btn" onClick={handleSave}>
            💾 Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
