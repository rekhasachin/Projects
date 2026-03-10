import api from './api';

export const bookingService = {
  // Get services for a salon
  getServices: async (salonId) => {
    try {
      console.log('Fetching services for salon:', salonId);
      const response = await api.get(`/services/salon/${salonId}/`);
      console.log('Raw services response:', response.data);
      
      // Handle paginated response
      if (response.data && response.data.results) {
        return response.data.results; // Extract the results array
      }
      
      // Handle direct array response (fallback)
      if (Array.isArray(response.data)) {
        return response.data;
      }
      
      // Handle other response formats
      console.warn('Unexpected services response format:', response.data);
      return [];
    } catch (error) {
      console.error('Error fetching services:', error);
      return [];
    }
  },

  // Get staff for a salon
  getStaff: async (salonId) => {
    try {
      console.log('Fetching staff for salon:', salonId);
      const response = await api.get(`/staff/salon/${salonId}/`);
      console.log('Raw staff response:', response.data);
      
      // Handle paginated response
      if (response.data && response.data.results) {
        return response.data.results; // Extract the results array
      }
      
      // Handle direct array response
      if (Array.isArray(response.data)) {
        return response.data;
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching staff:', error);
      return [];
    }
  },

  // Get available slots
  getAvailableSlots: async (salonId, staffId, date) => {
    try {
      const response = await api.get('/bookings/available-slots/', {
        params: {
          salon_id: salonId,
          staff_id: staffId,
          date: date
        }
      });
      return response.data.available_slots || [];
    } catch (error) {
      console.error('Error fetching slots:', error);
      return [];
    }
  },

  // Create booking
  createBooking: async (bookingData) => {
    try {
      const response = await api.post('/bookings/', bookingData);
      return response.data;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  // Get user's bookings
  getMyBookings: async () => {
    try {
      const response = await api.get('/bookings/');
      // Handle paginated response for bookings too
      if (response.data && response.data.results) {
        return response.data.results;
      }
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  },

  // Get booking history
  getBookingHistory: async () => {
    try {
      const response = await api.get('/bookings/history/');
      if (response.data && response.data.results) {
        return response.data.results;
      }
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching booking history:', error);
      return [];
    }
  },

  // Get single booking
  getBooking: async (id) => {
    try {
      const response = await api.get(`/bookings/${id}/`);
      return response.data;
    } catch (error) {
      console.error('Error fetching booking:', error);
      throw error;
    }
  },

  // Cancel booking
  cancelBooking: async (id) => {
    try {
      const response = await api.post(`/bookings/${id}/cancel/`);
      return response.data;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      throw error;
    }
  }
};