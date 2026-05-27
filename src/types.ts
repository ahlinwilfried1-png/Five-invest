/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'user';
export type EntryStatus = 'pending' | 'approved' | 'rejected';
export type UserStatus = 'active' | 'blocked';
export type InvestmentStatus = 'active' | 'expired';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  balance: number;
  dailyEarnings: number;
  totalEarnings: number;
  referralCode: string;
  referredBy?: string; // Referral code of the sponsor
  status: UserStatus;
  mobileMoneyName?: string;
  mobileMoneyNumber?: string;
  mobileMoneyProvider?: string; // e.g., 'MTN', 'Orange', 'Moov', 'Wave'
  createdAt: string;
  isOtpVerified: boolean;
  otpCode?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  dailyReturn: number;
  durationDays: number;
  bonus: number;
  purchaseLimit: number;
  image: string; // Base64 or URL
  isActive: boolean;
}

export interface Investment {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  purchasePrice: number;
  dailyReturn: number;
  durationDays: number;
  daysElapsed: number;
  earningsAccumulated: number;
  lastPayoutDate: string; // ISO date
  status: InvestmentStatus;
  purchaseDate: string; // ISO date
}

export interface Deposit {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  amount: number;
  proofImage?: string; // base64 or placeholder
  status: EntryStatus;
  createdAt: string;
  reference: string;
  notes?: string;
}

export interface Withdrawal {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  phone: string;
  provider: string; // MTN, Orange, wave, etc
  status: EntryStatus;
  createdAt: string;
  reference: string;
}

export interface Notification {
  id: string;
  userId: string; // 'all' for system messages
  title: string;
  message: string;
  type: 'info' | 'success' | 'alert' | 'admin';
  read: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'payout' | 'referral';
  amount: number;
  description: string;
  createdAt: string;
}

export interface TeamMember {
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  commissionEarned: number;
  role: string;
}

export interface SystemStats {
  totalUsers: number;
  totalInvested: number;
  totalWithdrawals: number;
  totalDeposits: number;
  globalStats: {
    activeProducts: number;
    pendingWithdrawals: number;
    pendingDeposits: number;
  };
}
