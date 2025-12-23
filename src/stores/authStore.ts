import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

// Demo users for testing
const demoUsers: Record<string, { password: string; user: User }> = {
  'admin@pos.ke': {
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@pos.ke',
      name: 'John Kamau',
      role: 'admin',
      createdAt: new Date(),
      isActive: true,
    },
  },
  'cashier@pos.ke': {
    password: 'cashier123',
    user: {
      id: '2',
      email: 'cashier@pos.ke',
      name: 'Mary Wanjiku',
      role: 'cashier',
      createdAt: new Date(),
      isActive: true,
    },
  },
  'manager@pos.ke': {
    password: 'manager123',
    user: {
      id: '3',
      email: 'manager@pos.ke',
      name: 'Peter Ochieng',
      role: 'manager',
      createdAt: new Date(),
      isActive: true,
    },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        const demoUser = demoUsers[email.toLowerCase()];
        if (demoUser && demoUser.password === password) {
          set({ user: demoUser.user, isAuthenticated: true, isLoading: false });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      setUser: (user) => {
        set({ user, isAuthenticated: !!user });
      },
    }),
    {
      name: 'pos-auth-storage',
    }
  )
);

export const hasPermission = (role: UserRole, requiredRoles: UserRole[]): boolean => {
  return requiredRoles.includes(role);
};
