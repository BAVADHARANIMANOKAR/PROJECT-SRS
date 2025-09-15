import React, { useEffect, useState } from "react";
import { getProfile } from "../utils/api";
import "../styles/auth.css";


const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      getProfile(parsedUser.username)
        .then((res) => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  if (loading)
    return (
      <div className="auth-container">
        <div className="auth-card success-message">
          <h2>Loading Profile...</h2>
          <p>Please wait while we fetch your details.</p>
        </div>
      </div>
    );

  if (!user)
    return (
      <div className="auth-container">
        <div className="auth-card success-message">
          <h2>User not found</h2>
        </div>
      </div>
    );

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">My Profile</h1>
        <div className="auth-form">
          <div className="form-group">
            <label>Username</label>
            <input type="text" value={user.username} disabled />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="text" value={user.email} disabled />
          </div>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={user.fullName} disabled />
          </div>
          <div className="form-group">
            <label>Role</label>
            <input type="text" value={user.role} disabled />
          </div>
          {user.organization && (
            <div className="form-group">
              <label>Organization</label>
              <input type="text" value={user.organization} disabled />
            </div>
          )}
          <div className="form-group">
            <label>Member Since</label>
            <input
              type="text"
              value={new Date(user.createdAt).toLocaleDateString()}
              disabled
            />
          </div>
        </div>
        <div className="auth-footer">
          <p>
            Want to update your details?{" "}
            <button className="link-button">Edit Profile</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
