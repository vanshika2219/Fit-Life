import { api } from '../../lib/apiClient.js';

export const getProfile = () => api.get('/users/me');
export const saveProfile = (data) => api.patch('/users/me', data);