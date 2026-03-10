import api from './api';

export const searchService = {
  // Global search
  global: async (query) => {
    const response = await api.get('/search/global/', { params: { q: query } });
    return response.data;
  },

  // Nearby salons
  nearby: async (lat, lng, radius = 10) => {
    const response = await api.get('/search/nearby/', {
      params: { lat, lng, radius }
    });
    return response.data;
  },
};