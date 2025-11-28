
export enum VipLevel {
  FREE = 0,
  VIP1 = 1,
  VIP2 = 2,
  VIP3 = 3
}

export interface User {
  id: string;
  username?: string;
  email?: string;
  securityPassword?: string;
  balanceDoge: number;
  balanceUsdt: number;
  vipLevel: VipLevel;
  lastMineTime: number; // Timestamp in ms
  miningRate: number; // Doge per day
  referralCode: string;
  teamCount: number;
}

export interface VipPlan {
  level: VipLevel;
  name: string;
  priceUsdt: number;
  dailyRate: number;
  durationDays: number;
  benefits: string[];
}

export enum Tab {
  MINE = 'mine',
  LEADERBOARD = 'leaderboard',
  TEAM = 'team',
  UPGRADE = 'upgrade',
  PROFILE = 'profile'
}
