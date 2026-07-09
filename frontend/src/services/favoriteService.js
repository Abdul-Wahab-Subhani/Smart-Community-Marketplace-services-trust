import api from './api';

export const listMyFavorites = () => api.get('/favorites').then((r) => r.data);
export const toggleFavorite = (targetType, targetId) => api.post('/favorites/toggle', { targetType, targetId }).then((r) => r.data);
