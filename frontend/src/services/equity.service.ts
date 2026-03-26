import api from '../lib/api';
import { mockGrants, mockExercises, mockUser, CURRENT_FMV } from '../data/mockData';

const isMockMode = () => {
  return import.meta.env.VITE_USE_MOCK_DATA === 'true' || localStorage.getItem('VITE_USE_MOCK_DATA') === 'true';
};

const getStoredGrants = () => {
  const stored = localStorage.getItem('equity_grants');
  if (stored) {
    return JSON.parse(stored);
  }
  return mockGrants;
};

const saveStoredGrants = (grants: any[]) => {
  localStorage.setItem('equity_grants', JSON.stringify(grants));
};

export const equityService = {
  getGrants: async () => {
    if (isMockMode()) {
      return getStoredGrants();
    }
    const response = await api.get('/equity/grants');
    return response.data;
  },
  getGrantById: async (id: string) => {
    if (isMockMode()) {
      return getStoredGrants().find((g: any) => g.id === id);
    }
    const response = await api.get(`/equity/grants/${id}`);
    return response.data;
  },
  getExercises: async () => {
    if (isMockMode()) {
      const stored = localStorage.getItem('equity_exercises');
      if (stored) return JSON.parse(stored);
      return mockExercises;
    }
    const response = await api.get('/equity/exercises');
    return response.data;
  },
  exerciseGrant: async (grantId: string, quantity: number) => {
    if (isMockMode()) {
      const grants = getStoredGrants();
      const grantIndex = grants.findIndex((g: any) => g.id === grantId);
      
      if (grantIndex !== -1) {
        const grant = grants[grantIndex];
        grant.exercised += quantity;
        grant.remaining -= quantity;
        if (grant.remaining <= 0) {
          grant.status = 'Exercised';
        }
        saveStoredGrants(grants);

        // Record exercise
        const exercises = JSON.parse(localStorage.getItem('equity_exercises') || '[]');
        const totalCost = quantity * grant.pricePerShare;
        const estimatedGain = (quantity * CURRENT_FMV) - totalCost;
        const taxLiability = estimatedGain * 0.3; // 30% mock tax

        exercises.push({
          id: `ex-${Date.now()}`,
          grantId: grant.grantId,
          date: new Date().toISOString(),
          quantity,
          estimatedGain,
          taxLiability,
          totalCost,
          status: 'Complete'
        });
        localStorage.setItem('equity_exercises', JSON.stringify(exercises));
      }
      return { success: true };
    }
    const response = await api.post(`/equity/grants/${grantId}/exercise`, { quantity });
    return response.data;
  },
  getUser: async () => {
    if (isMockMode()) {
      return mockUser;
    }
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch user, falling back to mock:', error);
      return mockUser;
    }
  }
};