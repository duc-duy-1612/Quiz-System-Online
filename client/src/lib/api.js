import axios from 'axios';
import { getToken } from './auth';

// Cùng origin với Vite (dev có proxy /api -> backend :5000)
const api = axios.create({
    baseURL: ''
});

api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
