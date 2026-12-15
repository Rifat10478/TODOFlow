import api from './api.js';

export const register = (payload) => api.post('/auth/register/', payload).then((r) => r.data);
export const login = (payload) => api.post('/auth/login/', payload).then((r) => r.data);
export const fetchMe = () => api.get('/auth/me/').then((r) => r.data);
export const updateMe = (payload) => api.patch('/auth/me/', payload).then((r) => r.data);

export const updateMeWithAvatar = (formData) =>
  api.patch('/auth/me/', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
