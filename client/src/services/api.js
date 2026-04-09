import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

export const getEvents = (page = 1, limit = 9) =>
  api.get('/events', { params: { page, limit } });

export const getEvent = (id) => api.get(`/events/${id}`);

export const createEvent = (data) => api.post('/events', data);

export const updateEvent = (id, data) => api.put(`/events/${id}`, data);

export const deleteEvent = (id) => api.delete(`/events/${id}`);
