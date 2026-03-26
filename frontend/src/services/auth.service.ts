import api from '../lib/api';

export const authService = {
  login: async (credentials?: any) => {
    // If no credentials (SSO) or mock data is enabled, use mock auth
    if (!credentials || import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      localStorage.setItem('auth', 'true');
      localStorage.setItem('accessToken', 'mock-access-token');
      localStorage.setItem('VITE_USE_MOCK_DATA', 'true'); // Force mock mode for services
      return { success: true };
    }
    const response = await api.post('/auth/login', credentials);
    if (response.data.accessToken) {
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
      localStorage.setItem('auth', 'true');
      localStorage.setItem('VITE_USE_MOCK_DATA', 'false');
    }
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('VITE_USE_MOCK_DATA');
  }
};