import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Có lỗi xảy ra. Vui lòng thử lại!';
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    }
    return Promise.reject({ message, status: error.response?.status });
  }
);

// Tour APIs
export const tourApi = {
  getAll: (params) => api.get('/tours', { params }),
  getOne: (id) => api.get(`/tours/${id}`),
  getAllAdmin: (params) => api.get('/tours/admin/list', { params }),
  create: (data) => api.post('/tours', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/tours/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => api.delete(`/tours/${id}`),
  addImages: (id, data) => api.post(`/tours/${id}/images`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

// Auth APIs
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

// Booking APIs
export const bookingApi = {
  create: (data) => api.post('/bookings', data),
  getMyBookings: (params) => api.get('/bookings/my', { params }),
  getOne: (id) => api.get(`/bookings/${id}`),
  cancel: (id, data) => api.put(`/bookings/${id}/cancel`, data),
  getAllAdmin: (params) => api.get('/bookings/admin/list', { params }),
  updateStatus: (id, data) => api.put(`/bookings/${id}/status`, data),
};

// Payment APIs
export const paymentApi = {
  process: (data) => api.post('/payments', data),
  getAll: (params) => api.get('/payments', { params }),
};

// Promotion APIs
export const promotionApi = {
  getAll: () => api.get('/promotions'),
  getAllAdmin: () => api.get('/promotions/admin/list'),
  verify: (data) => api.post('/promotions/verify', data),
  create: (data) => api.post('/promotions', data),
  update: (id, data) => api.put(`/promotions/${id}`, data),
  remove: (id) => api.delete(`/promotions/${id}`),
};

// Category APIs
export const categoryApi = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
};

// Review APIs
export const reviewApi = {
  getByTour: (tourId) => api.get(`/reviews/tour/${tourId}`),
  create: (data) => api.post('/reviews', data),
  getAllAdmin: () => api.get('/reviews/admin/list'),
  toggleApprove: (id) => api.put(`/reviews/${id}/toggle`),
  remove: (id) => api.delete(`/reviews/${id}`),
};

// Dashboard APIs
export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
  getRevenue: (params) => api.get('/dashboard/revenue', { params }),
  getTopTours: () => api.get('/dashboard/top-tours'),
  getRecentBookings: () => api.get('/dashboard/recent-bookings'),
};

// User APIs
export const userApi = {
  getAll: (params) => api.get('/users', { params }),
  toggleActive: (id) => api.put(`/users/${id}/toggle-active`),
};

export default api;
