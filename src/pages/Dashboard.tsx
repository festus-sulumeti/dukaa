import { useAuthStore } from '@/stores/authStore';
import AdminDashboard from './AdminDashboard';
import CashierDashboard from './CashierDashboard';

export default function Dashboard() {
  const { user } = useAuthStore();

  if (user?.role === 'admin' || user?.role === 'manager') {
    return <AdminDashboard />;
  }

  return <CashierDashboard />;
}
