import axios from 'axios';

// Ek common instance banate hain
const api = axios.create({
<<<<<<< HEAD
    baseURL: 'https://backend.arftoolingsolutions.com/public/api/',
=======
    baseURL: 'http://127.0.0.1:8000/api/contact',
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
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
export const submitContact = (data) => api.post('/contact', data);

// Video functions
export const getVideos = () => api.get('/videos');
export const createVideo = (videoData) => api.post('/videos/create', videoData);

export default api;