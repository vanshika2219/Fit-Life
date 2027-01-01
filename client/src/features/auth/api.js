import { api } from '../../lib/apiClient.js';

export const getMe = () => api.get('/users/me');
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const logout = () => api.post('/auth/logout');