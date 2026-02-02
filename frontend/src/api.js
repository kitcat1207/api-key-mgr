import axios from 'axios';

const API_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const login = async (username, password) => {
  const response = await api.post('/login', { username, password });
  return response.data;
};

// API Key APIs
export const getAPIKeys = async () => {
  const response = await api.get('/keys');
  return response.data;
};

export const getAPIKey = async (id) => {
  const response = await api.get(`/keys/${id}`);
  return response.data;
};

export const createAPIKey = async (keyData) => {
  const response = await api.post('/keys', keyData);
  return response.data;
};

export const updateAPIKey = async (id, keyData) => {
  const response = await api.put(`/keys/${id}`, keyData);
  return response.data;
};

export const deleteAPIKey = async (id) => {
  const response = await api.delete(`/keys/${id}`);
  return response.data;
};

export default api;
