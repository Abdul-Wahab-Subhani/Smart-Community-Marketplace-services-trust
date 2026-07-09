import api from './api';

export const getStats = () => api.get('/admin/stats').then((r) => r.data);
export const listUsers = (params) => api.get('/admin/users', { params }).then((r) => r.data);
export const suspendUser = (id) => api.patch(`/admin/users/${id}/suspend`).then((r) => r.data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`).then((r) => r.data);
export const listPendingListings = () => api.get('/admin/listings/pending').then((r) => r.data);
export const listAllListings = (params) => api.get('/admin/listings', { params }).then((r) => r.data);
export const approveListing = (type, id) => api.patch(`/admin/listings/${type}/${id}/approve`).then((r) => r.data);
export const rejectListing = (type, id, reason) => api.patch(`/admin/listings/${type}/${id}/reject`, { reason }).then((r) => r.data);
export const removeListing = (type, id) => api.patch(`/admin/listings/${type}/${id}/remove`).then((r) => r.data);
export const listReports = (params) => api.get('/admin/reports', { params }).then((r) => r.data);
export const resolveReport = (id, status, resolutionNote) => api.patch(`/admin/reports/${id}`, { status, resolutionNote }).then((r) => r.data);
