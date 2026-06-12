import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// INTERCEPTOR: Antes de que salga cualquier petición, revisa si hay un token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // Recupera el token guardado
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Lo añade a las cabeceras HTTP
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;