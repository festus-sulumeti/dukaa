// User & Auth Types
export type UserRole = 'admin' | 'manager' | 'cashier';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  isActive: boolean;
}

// Product Types
export interface Category {
  id: string;
  name: string;
  description?: string;
  color?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  category?: Category;
  buyingPrice: number;
  sellingPrice: number;
  stockCount: number;
  barcode?: string;
  taxRate: number;
  isActive: boolean;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  points: number;
  totalSpend: number;
  createdAt: Date;
  lastPurchase?: Date;
}

// Cart & Sales Types
export interface CartItem {
  product: Product;
  quantity: number;
  discount: number;
  discountType: 'percentage' | 'fixed';
}

export type PaymentMethod = 'cash' | 'card' | 'mpesa';

export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed';

export interface Payment {
  id: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  reference?: string;
  mpesaCode?: string;
  phone?: string;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  total: number;
  payment: Payment;
  customerId?: string;
  customer?: Customer;
  cashierId: string;
  cashier?: User;
  createdAt: Date;
  receiptNumber: string;
}

// Expense Types
export interface ExpenseCategory {
  id: string;
  name: string;
  color: string;
}

export interface Expense {
  id: string;
  categoryId: string;
  category?: ExpenseCategory;
  amount: number;
  description: string;
  notes?: string;
  createdAt: Date;
  createdBy: string;
}

// Dashboard Types
export interface DashboardStats {
  totalSales: number;
  totalTransactions: number;
  averageOrderValue: number;
  mpesaSales: number;
  cashSales: number;
  cardSales: number;
  topProducts: { product: Product; quantity: number; revenue: number }[];
  recentTransactions: Transaction[];
}

export interface ShiftSummary {
  startTime: Date;
  endTime?: Date;
  totalSales: number;
  totalTransactions: number;
  cashSales: number;
  mpesaSales: number;
  cardSales: number;
  cashierId: string;
}

// M-Pesa Types
export interface MpesaSTKPushRequest {
  phone: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
}

export interface MpesaSTKPushResponse {
  merchantRequestId: string;
  checkoutRequestId: string;
  responseCode: string;
  responseDescription: string;
  customerMessage: string;
}

export interface MpesaCallback {
  merchantRequestId: string;
  checkoutRequestId: string;
  resultCode: number;
  resultDesc: string;
  mpesaReceiptNumber?: string;
  transactionDate?: string;
  phoneNumber?: string;
  amount?: number;
}
