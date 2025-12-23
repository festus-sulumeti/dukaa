import { create } from 'zustand';
import type { Transaction, Customer, PaymentStatus } from '@/types';

// Demo customers
const demoCustomers: Customer[] = [
  {
    id: '1',
    name: 'Jane Muthoni',
    phone: '+254712345678',
    email: 'jane@example.com',
    points: 250,
    totalSpend: 15680,
    createdAt: new Date('2024-01-15'),
    lastPurchase: new Date('2024-12-20'),
  },
  {
    id: '2',
    name: 'David Kipchoge',
    phone: '+254723456789',
    points: 180,
    totalSpend: 12450,
    createdAt: new Date('2024-02-20'),
    lastPurchase: new Date('2024-12-18'),
  },
  {
    id: '3',
    name: 'Sarah Akinyi',
    phone: '+254734567890',
    email: 'sarah.akinyi@email.com',
    points: 420,
    totalSpend: 28900,
    createdAt: new Date('2023-11-10'),
    lastPurchase: new Date('2024-12-22'),
  },
  {
    id: '4',
    name: 'Michael Otieno',
    phone: '+254745678901',
    points: 85,
    totalSpend: 5200,
    createdAt: new Date('2024-06-05'),
    lastPurchase: new Date('2024-12-15'),
  },
];

// Demo transactions
const demoTransactions: Transaction[] = [
  {
    id: '1',
    items: [],
    subtotal: 450,
    taxAmount: 72,
    discountAmount: 0,
    total: 522,
    payment: {
      id: 'p1',
      method: 'mpesa',
      amount: 522,
      status: 'success',
      mpesaCode: 'RKG5H7JKLM',
      phone: '+254712345678',
      createdAt: new Date('2024-12-23T09:30:00'),
    },
    customerId: '1',
    cashierId: '2',
    createdAt: new Date('2024-12-23T09:30:00'),
    receiptNumber: 'RCP-20241223-001',
  },
  {
    id: '2',
    items: [],
    subtotal: 280,
    taxAmount: 44.8,
    discountAmount: 20,
    total: 304.8,
    payment: {
      id: 'p2',
      method: 'cash',
      amount: 304.8,
      status: 'success',
      createdAt: new Date('2024-12-23T10:15:00'),
    },
    cashierId: '2',
    createdAt: new Date('2024-12-23T10:15:00'),
    receiptNumber: 'RCP-20241223-002',
  },
  {
    id: '3',
    items: [],
    subtotal: 1200,
    taxAmount: 192,
    discountAmount: 50,
    total: 1342,
    payment: {
      id: 'p3',
      method: 'mpesa',
      amount: 1342,
      status: 'success',
      mpesaCode: 'RKG5H7KLNP',
      phone: '+254723456789',
      createdAt: new Date('2024-12-23T11:45:00'),
    },
    customerId: '2',
    cashierId: '2',
    createdAt: new Date('2024-12-23T11:45:00'),
    receiptNumber: 'RCP-20241223-003',
  },
  {
    id: '4',
    items: [],
    subtotal: 650,
    taxAmount: 104,
    discountAmount: 0,
    total: 754,
    payment: {
      id: 'p4',
      method: 'card',
      amount: 754,
      status: 'success',
      reference: 'TXN-4567890',
      createdAt: new Date('2024-12-22T14:20:00'),
    },
    customerId: '3',
    cashierId: '2',
    createdAt: new Date('2024-12-22T14:20:00'),
    receiptNumber: 'RCP-20241222-015',
  },
];

interface TransactionState {
  transactions: Transaction[];
  customers: Customer[];
  isLoading: boolean;
  mpesaStatus: PaymentStatus;
  currentMpesaRequest: string | null;
  
  // Actions
  addTransaction: (transaction: Omit<Transaction, 'id' | 'receiptNumber' | 'createdAt'>) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'points' | 'totalSpend'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  initiateMpesaPayment: (phone: string, amount: number) => Promise<boolean>;
  setMpesaStatus: (status: PaymentStatus) => void;
  
  // Computed
  getTodayTransactions: () => Transaction[];
  getTodaySales: () => number;
  getTransactionsByDateRange: (start: Date, end: Date) => Transaction[];
  getCustomerById: (id: string) => Customer | undefined;
  searchCustomers: (query: string) => Customer[];
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: demoTransactions,
  customers: demoCustomers,
  isLoading: false,
  mpesaStatus: 'pending',
  currentMpesaRequest: null,

  addTransaction: (transaction) => {
    const today = new Date();
    const receiptNumber = `RCP-${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}-${String(get().transactions.length + 1).padStart(3, '0')}`;
    
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      receiptNumber,
      createdAt: new Date(),
    };
    
    set((state) => ({ transactions: [newTransaction, ...state.transactions] }));
    
    // Update customer points if applicable
    if (transaction.customerId) {
      const pointsEarned = Math.floor(transaction.total / 100);
      get().updateCustomer(transaction.customerId, {
        points: (get().getCustomerById(transaction.customerId)?.points || 0) + pointsEarned,
        totalSpend: (get().getCustomerById(transaction.customerId)?.totalSpend || 0) + transaction.total,
        lastPurchase: new Date(),
      });
    }
  },

  addCustomer: (customer) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString(),
      points: 0,
      totalSpend: 0,
      createdAt: new Date(),
    };
    set((state) => ({ customers: [...state.customers, newCustomer] }));
  },

  updateCustomer: (id, updates) => {
    set((state) => ({
      customers: state.customers.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    }));
  },

  initiateMpesaPayment: async (phone: string, amount: number) => {
    set({ isLoading: true, mpesaStatus: 'processing' });
    
    // Simulate M-Pesa STK Push
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    // Simulate 90% success rate
    const success = Math.random() > 0.1;
    
    set({
      isLoading: false,
      mpesaStatus: success ? 'success' : 'failed',
      currentMpesaRequest: success ? `MPE${Date.now()}` : null,
    });
    
    return success;
  },

  setMpesaStatus: (status) => {
    set({ mpesaStatus: status });
  },

  getTodayTransactions: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return get().transactions.filter((t) => {
      const txDate = new Date(t.createdAt);
      txDate.setHours(0, 0, 0, 0);
      return txDate.getTime() === today.getTime();
    });
  },

  getTodaySales: () => {
    return get().getTodayTransactions().reduce((sum, t) => sum + t.total, 0);
  },

  getTransactionsByDateRange: (start, end) => {
    return get().transactions.filter((t) => {
      const txDate = new Date(t.createdAt);
      return txDate >= start && txDate <= end;
    });
  },

  getCustomerById: (id) => {
    return get().customers.find((c) => c.id === id);
  },

  searchCustomers: (query) => {
    if (!query) return get().customers;
    
    const lowerQuery = query.toLowerCase();
    return get().customers.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.phone.includes(query) ||
        c.email?.toLowerCase().includes(lowerQuery)
    );
  },
}));
