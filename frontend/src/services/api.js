import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('btbs_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
