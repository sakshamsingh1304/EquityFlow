import { User, Grant, Exercise } from '../types';

export const mockUser: User = {
  id: 'u1',
  name: 'Saksham Kushwaha',
  primaryEmail: 'saksham.kushwaha@equityflow.ai',
  backupEmail: 'saksham.kushwaha@gmail.com',
  supportPin: '508316',
  designation: 'Software Developer II',
  companyName: 'equityflow.ai',
};

export const mockGrants: Grant[] = [
  {
    id: 'g1',
    grantId: 'EF-2026-001',
    type: 'NSO',
    issueDate: '2026-01-10',
    status: 'Vesting',
    originalQuantity: 10000,
    exercised: 0,
    remaining: 10000,
    expiredQuantity: 0,
    pricePerShare: 1.5,
    vestingStart: '2026-01-10'
  },
  {
    id: 'g2',
    grantId: 'EF-2025-042',
    type: 'NSO',
    issueDate: '2025-06-15',
    status: 'Vesting',
    originalQuantity: 5000,
    exercised: 0,
    remaining: 5000,
    expiredQuantity: 0,
    pricePerShare: 0.85,
    vestingStart: '2025-06-15'
  }
];

export const CURRENT_FMV = 2.75;

export const mockExercises: Exercise[] = [];
