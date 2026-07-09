import api from './api';

export const createReview = (payload) => api.post('/reviews', payload).then((r) => r.data);
export const listReviewsForTarget = (targetType, targetId) => api.get(`/reviews/${targetType}/${targetId}`).then((r) => r.data);
export const reportReview = (id, reason) => api.post(`/reviews/${id}/report`, { reason }).then((r) => r.data);
