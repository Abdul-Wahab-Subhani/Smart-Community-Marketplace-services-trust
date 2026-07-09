import api from './api';

export const getUserProfile = (id) => api.get(`/users/${id}`).then((r) => r.data);
export const updateMyProfile = (payload) => api.put('/users/me', payload).then((r) => r.data);
export const changePassword = (payload) => api.put('/users/me/password', payload).then((r) => r.data);
export const getMyDashboard = () => api.get('/users/dashboard').then((r) => r.data);
