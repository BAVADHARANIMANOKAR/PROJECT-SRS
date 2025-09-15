import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../styles/navigation.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const dropdownRef = useRef(null);
    const mobileMenuRef = useRef(null);

    // Get user info from localStorage
    useEffect(() => {
        const checkUser = () => {
            try {
                const userData = localStorage.getItem('user');
                setUser(userData ? JSON.parse(userData) : null);
            } catch {
                localStorage.removeItem('user');
                setUser(null);
            }
        };
        checkUser();
        window.addEventListener('storage', checkUser);
        return () => window.removeEventListener('storage', checkUser);
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                setIsMobileMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('authToken');
        setUser(null);
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
        navigate('/');
        setTimeout(() => alert('You have been logged out!'), 100);
    };

    const isActiveRoute = (path) => location.pathname.startsWith(path);

    const getInitials = (name) => {
        if (!name) return 'U';
        const parts = name.trim().split(/\s+/);
        return parts.length === 1
            ? parts[0].substring(0, 2).toUpperCase()
            : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    const renderLinks = () => {
        if (!user) {
            return (
                <>
                    <Link to="/about" className={isActiveRoute('/about') ? 'active' : ''}>About</Link>
                    <Link to="/contact" className={isActiveRoute('/contact') ? 'active' : ''}>Contact</Link>
                    <Link to="/login" className={isActiveRoute('/login') ? 'active' : ''}>Login</Link>
                    <Link to="/signup" className="navbar-cta">Sign Up</Link>
                </>
            );
        }

        if (['HOST', 'ORGANIZER'].includes(user.role)) {
            return (
                <>
                    <Link to="/host/dashboard" className={isActiveRoute('/host/dashboard') ? 'active' : ''}>📊 Dashboard</Link>
                    <Link to="/create-event" className={isActiveRoute('/create-event') ? 'active' : ''}>➕ Create Event</Link>
                    <Link to="/manage-events" className={isActiveRoute('/manage-events') ? 'active' : ''}>🗂️ Manage Events</Link>

                </>
            );
        }

        // Attendee
        return (
            <>
                <Link to="/attendee/dashboard" className={isActiveRoute('/attendee/dashboard') ? 'active' : ''}>🏠 Dashboard</Link>
                <Link to="/attendee/my-events" className={isActiveRoute('/attendee/my-events') ? 'active' : ''}>🎟️ My Events</Link>
                <Link to="/attendee/tickets" className={isActiveRoute('/attendee/tickets') ? 'active' : ''}>🎫 Tickets</Link>
            </>
        );
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">
                {/* Logo */}
                <Link to="/" className="navbar-brand">🎤 Virtual Event Hosting</Link>

                {/* Desktop Links */}
                <div className="navbar-nav desktop-nav">
                    {renderLinks()}

                    {/* Profile Dropdown */}
                    {user && (
                        <div className="user-profile" ref={dropdownRef}>
                            <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="profile-button">
                                <div className="user-avatar">{getInitials(user.fullName || user.username)}</div>
                                <div className="user-info">
                                    <span className="user-name">{user.fullName || user.username}</span>
                                    <span className="user-role">{user.role.toLowerCase()}</span>
                                </div>
                            </button>
                            {isDropdownOpen && (
                                <div className="dropdown-menu">
                                    <div className="dropdown-header">
                                        <div className="user-avatar-large">{getInitials(user.fullName || user.username)}</div>
                                        <div>
                                            <div className="dropdown-name">{user.fullName || user.username}</div>
                                            <div className="dropdown-email">{user.email || `${user.username}@example.com`}</div>
                                            <div className="dropdown-role">{user.role} Account</div>
                                        </div>
                                    </div>
                                    <div className="dropdown-divider"></div>
                                    <Link to="/profile" className="dropdown-item">👤 My Profile</Link>
                                    <Link to="/settings" className="dropdown-item">⚙️ Settings</Link>

                                    <Link to="/help" className="dropdown-item">❓ Help</Link>
                                    <div className="dropdown-divider"></div>
                                    <button onClick={handleLogout} className="dropdown-item logout-btn">🚪 Sign Out</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}></span>
                </button>

                {/* Mobile Links */}
                {isMobileMenuOpen && (
                    <div className="mobile-nav" ref={mobileMenuRef}>
                        {renderLinks()}
                        {user && (
                            <>
                                <Link to="/profile">👤 My Profile</Link>
                                <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
