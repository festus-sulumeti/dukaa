import { create } from 'zustand';
import type { CartItem, Product, PaymentMethod, Customer } from '@/types';

interface CartState {
  items: CartItem[];
  selectedCustomer: Customer | null;
  paymentMethod: PaymentMethod | null;
  globalDiscount: number;
  globalDiscountType: 'percentage' | 'fixed';
  
  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyItemDiscount: (productId: string, discount: number, type: 'percentage' | 'fixed') => void;
  setGlobalDiscount: (discount: number, type: 'percentage' | 'fixed') => void;
  setCustomer: (customer: Customer | null) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  clearCart: () => void;
  
  // Computed
  getSubtotal: () => number;
  getTaxAmount: () => number;
  getDiscountAmount: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  selectedCustomer: null,
  paymentMethod: null,
  globalDiscount: 0,
  globalDiscountType: 'percentage',

  addItem: (product: Product) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.product.id === product.id);
      
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      
      return {
        items: [...state.items, { product, quantity: 1, discount: 0, discountType: 'percentage' }],
      };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  applyItemDiscount: (productId: string, discount: number, type: 'percentage' | 'fixed') => {
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, discount, discountType: type } : item
      ),
    }));
  },

  setGlobalDiscount: (discount: number, type: 'percentage' | 'fixed') => {
    set({ globalDiscount: discount, globalDiscountType: type });
  },

  setCustomer: (customer: Customer | null) => {
    set({ selectedCustomer: customer });
  },

  setPaymentMethod: (method: PaymentMethod) => {
    set({ paymentMethod: method });
  },

  clearCart: () => {
    set({
      items: [],
      selectedCustomer: null,
      paymentMethod: null,
      globalDiscount: 0,
      globalDiscountType: 'percentage',
    });
  },

  getSubtotal: () => {
    return get().items.reduce((total, item) => {
      const itemTotal = item.product.sellingPrice * item.quantity;
      const itemDiscount = item.discountType === 'percentage'
        ? itemTotal * (item.discount / 100)
        : item.discount * item.quantity;
      return total + (itemTotal - itemDiscount);
    }, 0);
  },

  getTaxAmount: () => {
    return get().items.reduce((total, item) => {
      const itemTotal = item.product.sellingPrice * item.quantity;
      const itemDiscount = item.discountType === 'percentage'
        ? itemTotal * (item.discount / 100)
        : item.discount * item.quantity;
      const taxableAmount = itemTotal - itemDiscount;
      return total + (taxableAmount * (item.product.taxRate / 100));
    }, 0);
  },

  getDiscountAmount: () => {
    const subtotal = get().getSubtotal();
    const { globalDiscount, globalDiscountType } = get();
    
    const itemDiscounts = get().items.reduce((total, item) => {
      const itemTotal = item.product.sellingPrice * item.quantity;
      return item.discountType === 'percentage'
        ? total + (itemTotal * (item.discount / 100))
        : total + (item.discount * item.quantity);
    }, 0);
    
    const globalDiscountAmount = globalDiscountType === 'percentage'
      ? subtotal * (globalDiscount / 100)
      : globalDiscount;
    
    return itemDiscounts + globalDiscountAmount;
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const tax = get().getTaxAmount();
    const { globalDiscount, globalDiscountType } = get();
    
    const globalDiscountAmount = globalDiscountType === 'percentage'
      ? subtotal * (globalDiscount / 100)
      : globalDiscount;
    
    return subtotal + tax - globalDiscountAmount;
  },

  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
