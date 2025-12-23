import { create } from 'zustand';
import type { Product, Category } from '@/types';

// Demo categories
const demoCategories: Category[] = [
  { id: '1', name: 'Beverages', color: '#3B82F6' },
  { id: '2', name: 'Snacks', color: '#F59E0B' },
  { id: '3', name: 'Dairy', color: '#10B981' },
  { id: '4', name: 'Bread & Bakery', color: '#8B5CF6' },
  { id: '5', name: 'Personal Care', color: '#EC4899' },
  { id: '6', name: 'Household', color: '#6366F1' },
];

// Demo products with Kenyan context
const demoProducts: Product[] = [
  {
    id: '1',
    name: 'Coca-Cola 500ml',
    sku: 'BEV001',
    categoryId: '1',
    buyingPrice: 35,
    sellingPrice: 50,
    stockCount: 120,
    barcode: '5449000000996',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Fanta Orange 500ml',
    sku: 'BEV002',
    categoryId: '1',
    buyingPrice: 35,
    sellingPrice: 50,
    stockCount: 80,
    barcode: '5449000000997',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Brookside Milk 500ml',
    sku: 'DAI001',
    categoryId: '3',
    buyingPrice: 50,
    sellingPrice: 65,
    stockCount: 45,
    barcode: '6909900001234',
    taxRate: 0,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Lay\'s Crisps 100g',
    sku: 'SNK001',
    categoryId: '2',
    buyingPrice: 80,
    sellingPrice: 120,
    stockCount: 60,
    barcode: '6901234567890',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    name: 'Supa Loaf Bread',
    sku: 'BRD001',
    categoryId: '4',
    buyingPrice: 45,
    sellingPrice: 55,
    stockCount: 30,
    barcode: '6909900005678',
    taxRate: 0,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    name: 'Safaricom Airtime 100',
    sku: 'AIR001',
    categoryId: '6',
    buyingPrice: 95,
    sellingPrice: 100,
    stockCount: 500,
    taxRate: 0,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '7',
    name: 'Dettol Soap 175g',
    sku: 'PER001',
    categoryId: '5',
    buyingPrice: 85,
    sellingPrice: 120,
    stockCount: 40,
    barcode: '6909900009876',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '8',
    name: 'Blue Band Margarine 500g',
    sku: 'DAI002',
    categoryId: '3',
    buyingPrice: 180,
    sellingPrice: 220,
    stockCount: 25,
    barcode: '6909900003456',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '9',
    name: 'Tusker Lager 500ml',
    sku: 'BEV003',
    categoryId: '1',
    buyingPrice: 150,
    sellingPrice: 200,
    stockCount: 100,
    barcode: '6909900007890',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '10',
    name: 'Weetabix 450g',
    sku: 'SNK002',
    categoryId: '2',
    buyingPrice: 350,
    sellingPrice: 420,
    stockCount: 15,
    barcode: '6909900001111',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '11',
    name: 'Harpic Toilet Cleaner 750ml',
    sku: 'HOU001',
    categoryId: '6',
    buyingPrice: 200,
    sellingPrice: 280,
    stockCount: 20,
    barcode: '6909900002222',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '12',
    name: 'Colgate Toothpaste 100ml',
    sku: 'PER002',
    categoryId: '5',
    buyingPrice: 120,
    sellingPrice: 160,
    stockCount: 35,
    barcode: '6909900003333',
    taxRate: 16,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

interface ProductState {
  products: Product[];
  categories: Category[];
  searchQuery: string;
  selectedCategory: string | null;
  isLoading: boolean;
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (categoryId: string | null) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, quantity: number) => void;
  
  // Computed
  getFilteredProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
  getLowStockProducts: () => Product[];
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: demoProducts,
  categories: demoCategories,
  searchQuery: '',
  selectedCategory: null,
  isLoading: false,

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setSelectedCategory: (categoryId: string | null) => {
    set({ selectedCategory: categoryId });
  },

  addProduct: (product) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({ products: [...state.products, newProduct] }));
  },

  updateProduct: (id, updates) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
      ),
    }));
  },

  deleteProduct: (id) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },

  updateStock: (id, quantity) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, stockCount: Math.max(0, p.stockCount + quantity), updatedAt: new Date() } : p
      ),
    }));
  },

  getFilteredProducts: () => {
    const { products, searchQuery, selectedCategory } = get();
    
    return products.filter((product) => {
      const matchesSearch = searchQuery
        ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.barcode?.includes(searchQuery)
        : true;
      
      const matchesCategory = selectedCategory
        ? product.categoryId === selectedCategory
        : true;
      
      return matchesSearch && matchesCategory && product.isActive;
    });
  },

  getProductById: (id) => {
    return get().products.find((p) => p.id === id);
  },

  getLowStockProducts: () => {
    return get().products.filter((p) => p.stockCount <= 10 && p.isActive);
  },
}));
