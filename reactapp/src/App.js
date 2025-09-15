import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventCreator from './components/EventCreator';
import EventList from './components/EventList';
import EventInterface from './components/EventInterface';
import EventSummary from './components/EventSummary';
import HostDashboard from './components/HostDashboard';
import Login from './components/Login';
import Signup from './components/Signup';
import ProfilePage from './components/ProfilePage'; 
import SettingsPage from './components/SettingsPage';

import './styles/index.css';
import './styles/navigation.css';
import './styles/auth.css';
import './styles/dashboard.css';
import './styles/forms.css';
import './styles/lists.css';
import HelpPage from 'components/HelpPage';
import ManageEvents from 'components/ManageEvent';
import ResourceLibrary from 'components/Resource';
import ViewAnalytics from 'components/ViewAnalytics';
import GoLivePage from 'components/GoLivePage';
import RegistrationPage from 'components/Register';
import MyEvent from 'components/MyEvent';

// --- ProtectedRoute supporting multiple roles ---
function ProtectedRoute({ children, allowedRoles = [] }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            const parsedUser = JSON.parse(userData);
            if (!allowedRoles.length || allowedRoles.includes(parsedUser.role)) {
                setUser(parsedUser);
            }
        }
        setLoading(false);
    }, [allowedRoles]);

    if (loading) return <div className="loading">Loading...</div>;
    if (!user) return <Login onLogin={(userData) => setUser(userData)} />;

    return children;
}

// --- EventInterface wrapper for fallback state ---
function EventInterfaceWrapper() {
    const location = useLocation();
    const params = useParams();

    if (!location.state) {
        return (
            <EventInterface
                location={{
                    state: {
                        sessions: [
                            {
                                sessionId: 1,
                                title: 'Fallback Session',
                                description: 'This is a fallback session.',
                                duration: 30
                            }
                        ],
                        event: { duration: 120 },
                        participationId: params.participationId,
                        attendeeUsername: 'guest'
                    }
                }}
            />
        );
    }
    return <EventInterface location={location} />;
}

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                setUser(JSON.parse(userData));
            } catch {
                localStorage.removeItem('user');
            }
        }
    }, []);

    const handleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={
                    <div className="dashboard-container">
                        <div className="container">
                            <div className="welcome-section">
                                <div className="welcome-content">
                                    <h1 className="welcome-title">Virtual Event Hosting Platform</h1>
                                    {user ? (
                                        <div>
                                            <p className="welcome-subtitle">Welcome back, {user.fullName || user.username}!</p>
                                            <p>Role: {user.role}</p>
                                            <div className="welcome-actions">
                                                {['HOST', 'ORGANIZER'].includes(user.role) ? (
                                                    <>
                                                        <a href="/host/dashboard" className="welcome-btn">Go to Dashboard</a>
                                                        <a href="/create-event" className="welcome-btn">Create New Event</a>
                                                    </>
                                                ) : (
                                                    <>
                                                        <a href="/attendee/dashboard" className="welcome-btn">View My Events</a>
                                                        <a href="/events" className="welcome-btn">Browse Events</a>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <p className="welcome-subtitle">Login or sign up to join or host events.</p>
                                            <div className="welcome-actions">
                                                <a href="/login" className="welcome-btn">Login</a>
                                                <a href="/signup" className="welcome-btn">Sign Up</a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                } />

                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/signup" element={<Signup />} />

                <Route 
                      path="/settings" 
                      element={
                        <ProtectedRoute allowedRoles={['HOST','ORGANIZER','ATTENDEE']}>
                          <SettingsPage />
                        </ProtectedRoute>
                      } 
                    />

                    <Route
  path="/manage-events"
  element={
    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
      <ManageEvents />
    </ProtectedRoute>
  }
/>

                    <Route 
                    path="/resources"
                    element={
                        <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
                        <ResourceLibrary />
                        </ProtectedRoute>
                    }
                    />

                    <Route 
                    path="/event-analytics/:eventId" 
                    element={
                        <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
                        <ViewAnalytics />
                        </ProtectedRoute>
                    }
                    />
                    <Route 
  path="/host/dashboard/analytics" 
  element={
    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
      <ViewAnalytics />
    </ProtectedRoute>
  } 
/>

<Route
  path="/host/dashboard/go-live/:eventId"
  element={
    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
      <GoLivePage />
    </ProtectedRoute>
  }
/>

<Route
  path="/events/register/:eventId"
  element={
    <ProtectedRoute allowedRoles={['ATTENDEE']}>
      <RegistrationPage />
    </ProtectedRoute>
  }
/>                    
<Route
  path="/attendee/my-events"
  element={
    <ProtectedRoute allowedRoles={['ATTENDEE']}>
      <MyEvent />
    </ProtectedRoute>
  }
/>

                    <Route 
                      path="/help" 
                      element={
                        <ProtectedRoute allowedRoles={['HOST','ORGANIZER','ATTENDEE']}>
                          <HelpPage />
                        </ProtectedRoute>
                      } 
                    />
                    {/* HOST / ORGANIZER */}
                    <Route
                      path="/host/dashboard"
                      element={
                        <ProtectedRoute allowedRoles={['HOST', 'ORGANIZER','ATTENDEE']}>
                          {user && <HostDashboard hostUsername={user.username} />}
                        </ProtectedRoute>
                      }
                    />



                {/* HOST / ORGANIZER */}
                <Route path="/host/dashboard" element={
                    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
                        <HostDashboard hostUsername={user?.username || 'host1'} />
                    </ProtectedRoute>
                } />
                <Route path="/create-event" element={
                    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
                        <EventCreator />
                    </ProtectedRoute>
                } />
                <Route path="/edit-event/:eventId" element={
                    <ProtectedRoute allowedRoles={['HOST','ORGANIZER']}>
                        <EventCreator />
                    </ProtectedRoute>
                } />

                {/* ATTENDEE */}
                <Route path="/attendee/dashboard" element={
                    <ProtectedRoute allowedRoles={['ATTENDEE']}>
                        <div className="dashboard-container">
                            <div className="container">
                                <h1 className="welcome-title">Attendee Dashboard</h1>
                                <p className="welcome-subtitle">Welcome, {user?.fullName || user?.username}!</p>
                                <a href="/events" className="welcome-btn">Browse Available Events</a>
                            </div>
                        </div>
                    </ProtectedRoute>
                } />
                <Route path="/events" element={
                    <ProtectedRoute allowedRoles={['ATTENDEE']}>
                        <EventList />
                    </ProtectedRoute>
                } />
                <Route path="/events/:participationId" element={
                    <ProtectedRoute allowedRoles={['ATTENDEE']}>
                        <EventInterfaceWrapper />
                    </ProtectedRoute>
                } />
                <Route path="/event-summary/:eventId" element={
                    <ProtectedRoute allowedRoles={['ATTENDEE']}>
                        <EventSummary />
                    </ProtectedRoute>
                } />

                {/* Profile Page */}
                <Route path="/profile" element={
                    <ProtectedRoute allowedRoles={[]}>
                        <ProfilePage username={user?.username || 'guest'} />
                    </ProtectedRoute>
                } />

                {/* About / Contact */}
                <Route path="/about" element={
                    <div className="dashboard-container">
                        <div className="container">
                            <h1>About Us</h1>
                            <p>Virtual event hosting platform for attendees, hosts, and organizers.</p>
                        </div>
                    </div>
                } />
                <Route path="/contact" element={
                    <div className="dashboard-container">
                        <div className="container">
                            <h1>Contact Us</h1>
                            <p>Email: support@eventplatform.com</p>
                            <p>Phone: +1-234-567-8900</p>
                        </div>
                    </div>
                } />
            </Routes>
        </Router>
    );
}

export default App;
