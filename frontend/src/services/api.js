import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('ct_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ct_token');
      localStorage.removeItem('ct_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  me: () => API.get('/auth/me'),
};

// User
export const userAPI = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (data) => API.put('/users/profile', data),
  getStats: () => API.get('/users/stats'),
};

// Coding Profiles
export const profileAPI = {
  getAll: () => API.get('/profiles'),
  add: (data) => API.post('/profiles', data),
  update: (id, data) => API.put(`/profiles/${id}`, data),
  delete: (id) => API.delete(`/profiles/${id}`),
};

// Progress
export const progressAPI = {
  getAll: (period) => API.get(`/progress?period=${period || 'weekly'}`),
  add: (data) => API.post('/progress', data),
  update: (id, data) => API.put(`/progress/${id}`, data),
  delete: (id) => API.delete(`/progress/${id}`),
};

// Goals
export const goalAPI = {
  getAll: () => API.get('/goals'),
  add: (data) => API.post('/goals', data),
  update: (id, data) => API.put(`/goals/${id}`, data),
  delete: (id) => API.delete(`/goals/${id}`),
};

// Notes
export const noteAPI = {
  getAll: (params) => API.get('/notes', { params }),
  add: (data) => API.post('/notes', data),
  update: (id, data) => API.put(`/notes/${id}`, data),
  delete: (id) => API.delete(`/notes/${id}`),
};

// Topics
export const topicAPI = {
  getAll: () => API.get('/topics'),
  update: (topic, data) => API.put(`/topics/${topic}`, data),
};

// Search
export const searchAPI = {
  search: (q) => API.get(`/search?q=${encodeURIComponent(q)}`),
};

export default API;
