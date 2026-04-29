import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('btbs_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // 401 Unauthorized → session expired or tampered token → force logout
    if (status === 401) {
      sessionStorage.removeItem('btbs_token');
      sessionStorage.removeItem('btbs_user');
      
      // Determine where to redirect based on current path
      const path = window.location.pathname;
      
      // DO NOT redirect if we are already on the login page (prevents losing error state)
      if (path === '/login' || path === '/register') {
        return Promise.reject(error);
      }

      window.location.href = '/login';
      return Promise.reject(error);
    }

    // 403 Forbidden → do not alert (let the caller handle)
    if (status === 403) {
      return Promise.reject(error);
    }

    // All other errors → show message (skip for cancel-specific errors that callers handle)
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    if (status !== 400) {
      // Only alert for non-validation errors; 400s are better handled by forms
      console.error('[API Error]', message);
    }

    return Promise.reject(error);
  }
);

export default api;
