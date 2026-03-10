import api from './api';

export const reviewService = {
  // Get salon reviews
  getSalonReviews: async (salonId) => {
    const response = await api.get(`/reviews/salon/${salonId}/`);
    return response.data;
  },

  // Get salon rating
  getSalonRating: async (salonId) => {
    const response = await api.get(`/reviews/salon/${salonId}/rating/`);
    return response.data;
  },

  // Create review
  create: async (data) => {
    const response = await api.post('/reviews/create/', data);
    return response.data;
  },

  // Get user's reviews
  getMyReviews: async () => {
    const response = await api.get('/reviews/my-reviews/');
    return response.data;
  },

  // Update review
  update: async (id, data) => {
    const response = await api.put(`/reviews/${id}/`, data);
    return response.data;
  },

  // Delete review
  delete: async (id) => {
    const response = await api.delete(`/reviews/${id}/`);
    return response.data;
  },
};