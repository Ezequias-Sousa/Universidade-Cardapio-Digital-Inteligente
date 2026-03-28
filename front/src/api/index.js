import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
});

// Interceptor para adicionar o token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const ItemService = {
  getAll: () => api.get('/items'),
  create: (data) => api.post('/items', data),
  update: (id, data) => api.put(`/items/${id}`, data),
  delete: (id) => api.delete(`/items/${id}`),
};

export const CategoryService = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
};

export const TableService = {
  getAll: () => api.get('/tables'),
  getByNumber: (number) => api.get(`/tables/${number}`),
  create: (data) => api.post('/tables', data),
};

export const OrderService = {
  getAll: () => api.get('/orders'),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};

export const AuthService = {
  login: (credentials) => api.post('/auth/login', credentials),
};

export default api;
