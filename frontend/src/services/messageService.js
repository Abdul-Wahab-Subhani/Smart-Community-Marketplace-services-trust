import api from './api';

export const listMyConversations = () => api.get('/chat/conversations').then((r) => r.data);
export const startConversation = (recipientId, relatedType, relatedId) =>
  api.post('/chat/conversations', { recipientId, relatedType, relatedId }).then((r) => r.data);
export const getMessages = (conversationId) => api.get(`/chat/conversations/${conversationId}/messages`).then((r) => r.data);
export const sendMessage = (formData) =>
  api.post('/chat/messages', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
