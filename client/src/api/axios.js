import axios from 'axios';

export const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: BASE + '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const imgUrl = (p) => {
  if (!p?.image || p.image.includes('placehold.co')) return null;
  return p.image.startsWith('http') ? p.image : BASE + p.image;
};

export const CATEGORIES = ['Automatic', 'Chronograph', 'Dress', 'Diver', 'Everyday'];

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

export default api;