// User types
export interface User {
  _id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  role: 'customer' | 'vendor' | 'admin';
  isVerified: boolean;
  avatar?: string;
  dateOfBirth?: Date;
  city: string;
  area: string;
  savedAddresses?: Address[];
  preferredPaymentMethod?: 'stripe' | 'mpesa' | 'cash';
  totalOrders?: number;
  totalSpent?: number;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Address {
  label: string;
  street: string;
  city: string;
  area: string;
  coordinates?: { lat: number; lng: number };
  isDefault: boolean;
}

// Store/Vendor types
export interface Store {
  _id: string;
  name: string;
  owner: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  category: 'grocery' | 'food' | 'pharmacy' | 'electronics' | 'clothing' | 'other';
  imageUrl: string;
  isActive: boolean;
  rating: number;
  reviewCount?: number;
  deliveryTime: number;
  minimumOrder: number;
  operatingHours?: { open: string; close: string };
  coordinates?: { lat: number; lng: number };
  totalOrders?: number;
  acceptedPayments?: string[];
  businessLicense?: string;
  verifiedAt?: Date;
  createdAt: Date;
  updatedAt?: Date;
}

// Product types
export interface Product {
  _id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  imageUrl: string;
  stock: number;
  isAvailable: boolean;
  rating?: number;
  reviewCount?: number;
  sku?: string;
  expiryDate?: Date;
  supplier?: string;
  barcode?: string;
  createdAt: Date;
  updatedAt?: Date;
}

// Cart types
export interface CartItem {
  productId: string;
  storeName: string;
  quantity: number;
  price: number;
  name: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount?: number;
  total: number;
}

// Order types
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'on-way' | 'delivered' | 'cancelled';

export interface Order {
  _id: string;
  userId: string;
  storeId: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount?: number;
  total: number;
  status: OrderStatus;
  deliveryAddress: Address;
  paymentMethod: 'stripe' | 'mpesa' | 'cash';
  paymentStatus?: 'pending' | 'completed' | 'failed';
  estimatedDelivery: Date;
  actualDelivery?: Date;
  driverId?: string;
  notes?: string;
  tip?: number;
  rating?: number;
  reviewText?: string;
  trackingUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Review types
export interface Review {
  _id: string;
  userId: string;
  orderId?: string;
  productId?: string;
  storeId?: string;
  rating: number;
  reviewText: string;
  createdAt: Date;
}

// Auth types
export interface AuthResponse {
  token: string;
  user: User;
}
