import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

// ---------------------- AUTH ----------------------
export const login = (credentials) =>
  axios.post(`${API_URL}/auth/login`, credentials);

export const register = (userData) =>
  axios.post(`${API_URL}/auth/register`, userData);

export const logout = (username) =>
  axios.post(`${API_URL}/auth/logout`, { username });

// ---------------------- ORGANIZER / HOST ----------------------
export const createEvent = (eventData) =>
  axios.post(`${API_URL}/events`, eventData);

export const addSessionToEvent = (eventId, sessionData) =>
  axios.post(`${API_URL}/events/${eventId}/sessions`, sessionData);



export const getEventsByOrganizer = (organizerUsername) =>
  axios.get(`${API_URL}/events`, {
    params: { createdBy: organizerUsername },
  });

export const setEventStatus = (eventId, isActive) =>
  axios.patch(`${API_URL}/events/${eventId}/status`, { isActive });


  // ---------------------- PARTICIPANT ----------------------
export const getAvailableEvents = () =>
  axios.get(`${API_URL}/events/available`);

export const getMyEvents = (username) =>
  axios.get(`${API_URL}/events/my`, {
    params: { username },  // must match backend param
  });

export const registerForEvent = (eventId, username) =>
  axios.post(`${API_URL}/events/${eventId}/register`, { username });

export const searchEvents = (params) =>
  axios.get(`${API_URL}/events/search`, { params });


  export const joinEvent = (eventId, username) =>
  axios.post(`${API_URL}/events/${eventId}/join`, { username });

export const joinSession = (eventId, sessionId, participantUsername) =>
  axios.post(
    `${API_URL}/participants/events/${eventId}/sessions/${sessionId}/join`,
    { participantUsername }
  );

export const leaveEvent = (eventId, participantUsername) =>
  axios.post(`${API_URL}/participants/events/${eventId}/leave`, {
    participantUsername,
  });

  export const getProfile = (username) =>
  axios.get(`${API_URL}/users/${username}`);


export const submitFeedback = (eventId, feedback) =>
  axios.post(`${API_URL}/participants/events/${eventId}/feedback`, feedback);

export const getTicket = (eventId, participantUsername) =>
  axios.get(`${API_URL}/participants/events/${eventId}/ticket`, {
    params: { participantUsername },
  });


  export const completeEvent = (participationId) => {
  return axios.post(`${API_URL}/events/participants/${participationId}/complete`);
};

export const getEventSummary = (eventId) => {
  return axios.get(`${API_URL}/events/${eventId}/summary`);
};

export const getEventsByHost = (hostUsername) => {
  return axios.get(`${API_URL}/events/host/${hostUsername}`);
};

export const deleteEvent = async (eventId) => {
  return await axios.delete(`${API_URL}/events/${eventId}`);
};

// ---------------------- EXPORT ----------------------

export const getResources = () => axios.get(`${API_URL}/resources`);

export const uploadResource = (fileData) =>
  axios.post(`${API_URL}/resources/upload`, fileData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteResource = (resourceId) =>
  axios.delete(`${API_URL}/resources/${resourceId}`);

const api = {
  // Auth
  login,
  register,
  logout,
  deleteEvent,

  // Organizer/Host
  createEvent,
  addSessionToEvent,
  getEventsByOrganizer,
  setEventStatus,

  getResources,
  deleteResource,
  uploadResource,

  // Participant
  getAvailableEvents,
  registerForEvent,
  joinSession,
  leaveEvent,
  submitFeedback,
  getTicket,
};

export default api;
