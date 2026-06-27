import axios from 'axios';

// Ek common instance banate hain
const api = axios.create({
    baseURL: 'https://designtest.alwaysdata.net/laravel/api',
});

// Har request se pehle token check karega
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginAdmin = (credentials) => api.post('/login', credentials);

// Gallery functions
export const getGallery = () => api.get('/gallery');
export const createGallery = (formData) => api.post('/gallery/create', formData, {
    headers: { 'Content-Type': 'multipart/form-data' } // Image ke liye zaroori hai
});

// Video functions
export const getVideos = () => api.get('/videos');
export const createVideo = (videoData) => api.post('/videos/create', videoData);

export default api;