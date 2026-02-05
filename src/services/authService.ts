import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/auth';

export const authService = {
  // Register a new user
  register: async (userData: any) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    if (response.data.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data.data));
    }
    return response.data;
  },

  // Login existing user
  login: async (userData: any) => {
    const response = await axios.post(`${API_URL}/login`, userData);
    if (response.data.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data.data));
    }
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('user');
  },

  // Get current user
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  }
};