import api from './api';

export const createBooking = (payload) => api.post('/bookings', payload).then((r) => r.data);
export const listMyBookings = (params) => api.get('/bookings', { params }).then((r) => r.data);
export const getBooking = (id) => api.get(`/bookings/${id}`).then((r) => r.data);
export const updateBookingStatus = (id, status, note) => api.patch(`/bookings/${id}/status`, { status, note }).then((r) => r.data);
