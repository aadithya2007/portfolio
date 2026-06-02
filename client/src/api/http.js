import axios from 'axios';
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const http = axios.create({ baseURL: API_URL, timeout: 15000 });
http.interceptors.request.use((config) => { const token = localStorage.getItem('aadithya_admin_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
export const imageUrl = (id) => id ? `${API_URL}/uploads/files/${id}` : '';
