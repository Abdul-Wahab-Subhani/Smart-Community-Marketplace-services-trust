import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      // Token invalid/expired — clear it so ProtectedRoute redirects to login.
      localStorage.removeItem('sc_token');
      localStorage.removeItem('sc_user');
    }
    return Promise.reject(error);
  }
);

export default api;
