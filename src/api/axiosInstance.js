import axios from 'axios';

const api = axios.create({
  // Use the Vite environment variable, fallback to localhost for dev
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/apihttps://eatoes-backend-cmzt.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Add interceptors for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);

export default api;