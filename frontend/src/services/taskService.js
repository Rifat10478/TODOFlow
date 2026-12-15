import api from './api.js';

export const getTasks = (params = {}) =>
  api.get('/tasks/', { params }).then((r) => r.data);

export const createTask = (payload) => api.post('/tasks/', payload).then((r) => r.data);
export const updateTask = (id, payload) => api.put(`/tasks/${id}/`, payload).then((r) => r.data);
export const patchTask = (id, payload) => api.patch(`/tasks/${id}/`, payload).then((r) => r.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}/`).then((r) => r.data);
export const toggleTask = (task) => patchTask(task.id, { status: !task.status });
