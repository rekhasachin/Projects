import api from './api';

export const salonService = {
  // Get salon details
  getSalon: async (salonId) => {
    try {
      const response = await api.get(`/salons/${salonId}/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching salon:', error);
      throw error;
    }
  }
};