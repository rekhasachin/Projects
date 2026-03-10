import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,

      login: async (credentials) => {
        set({ isLoading: true });
        try {
          console.log('Login attempt with:', credentials.email);
          const response = await api.post('/accounts/login/', credentials);
          const { access, refresh, user } = response.data;
          
          localStorage.setItem('access_token', access);
          localStorage.setItem('refresh_token', refresh);
          
          set({ user, token: access, isLoading: false });
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          console.error('Login error:', error.response?.data);
          
          let errorMessage = 'Login failed';
          if (error.response?.data) {
            if (error.response.data.non_field_errors) {
              errorMessage = error.response.data.non_field_errors[0];
            } else if (error.response.data.email) {
              errorMessage = error.response.data.email[0];
            } else if (error.response.data.password) {
              errorMessage = error.response.data.password[0];
            } else {
              errorMessage = JSON.stringify(error.response.data);
            }
          }
          
          return { success: false, error: errorMessage };
        }
      },

      register: async (userData) => {
        set({ isLoading: true });
        try {
          console.log('Registering with:', userData);
          const response = await api.post('/accounts/register/', userData);
          console.log('Registration success:', response.data);
          set({ isLoading: false });
          return { success: true, data: response.data };
        } catch (error) {
          set({ isLoading: false });
          console.error('Registration error:', error.response?.data);
          
          let errorMessage = 'Registration failed';
          if (error.response?.data) {
            const errorData = error.response.data;
            if (typeof errorData === 'object') {
              const firstKey = Object.keys(errorData)[0];
              errorMessage = `${firstKey}: ${errorData[firstKey]}`;
            } else {
              errorMessage = errorData;
            }
          }
          
          return { success: false, error: errorMessage };
        }
      },

      logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        set({ user: null, token: null });
      },

      checkAuth: () => {
        const token = localStorage.getItem('access_token');
        if (token) {
          set({ token });
        }
      },
    }),
    {
      name: 'auth-storage',
      getStorage: () => localStorage,
    }
  )
);