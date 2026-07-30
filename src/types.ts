
export type UserRole = 'user' | 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  membershipId?: string;
  photoURL?: string;
  phone?: string;
}

export interface Court {
  id: string;
  name: string;
  description: string;
  type: 'indoor' | 'outdoor';
  hourlyRate: number;
  imageUrl?: string;
}

export interface Reservation {
  id: string;
  courtId: string;
  userId: string;
  date: string;
  startTime: string;
  duration: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'failed' | 'completed';
  qrCode?: string;
  paymentExpiresAt?: string;
  createdAt: any;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  expiryDate: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: any;
}
