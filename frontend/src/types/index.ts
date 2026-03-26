export interface User {
  id: string;
  name: string;
  primaryEmail: string;
  backupEmail: string;
  supportPin: string;
  designation?: string;
  companyName?: string;
}

export interface Grant {
  id: string;
  grantId: string; // e.g., EF-2026
  type: 'NSO' | 'ISO' | 'RSU';
  issueDate: string;
  status: 'Vesting' | 'Exercised' | 'Expired';
  originalQuantity: number;
  exercised: number;
  remaining: number;
  expiredQuantity: number;
  pricePerShare: number;
  vestingStart: string;
}

export interface VestingPeriod {
  period: number;
  vestingDate: string;
  amountVested: number;
  cumulativeVested: number;
}

export interface Exercise {
  id: string;
  grantId: string;
  date: string;
  quantity: number;
  estimatedGain: number;
  taxLiability: number;
  totalCost: number;
}
