import api from './api';

export const statsService = {
  // Get platform stats
  getPlatformStats: async () => {
    try {
      const response = await api.get('/stats/platform/');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      // Return default values instead of null
      return {
        total_customers: 0,
        total_salons: 0,
        total_services: 0,
        total_bookings: 0,
        total_reviews: 0,
        avg_rating: 0
      };
    }
  }
};