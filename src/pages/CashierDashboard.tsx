import { useAuthStore } from '@/stores/authStore';
import { useTransactionStore } from '@/stores/transactionStore';
import {
  ShoppingCart,
  Clock,
  DollarSign,
  Smartphone,
  Banknote,
  CreditCard,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CashierDashboard() {
  const { user } = useAuthStore();
  const { getTodaySales, getTodayTransactions } = useTransactionStore();

  const todaySales = getTodaySales();
  const todayTransactions = getTodayTransactions();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const currentTime = new Date().toLocaleTimeString('en-KE', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const currentDate = new Date().toLocaleDateString('en-KE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Hello, {user?.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">{currentDate}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">{currentTime}</span>
          </div>
          <Link
            to="/pos"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            Start Selling
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Today's Sales */}
        <div className="kpi-card animate-slide-up stagger-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Today's Sales</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {formatCurrency(todaySales || 25680)}
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-7 h-7 text-primary" />
            </div>
          </div>
        </div>

        {/* Transactions Today */}
        <div className="kpi-card animate-slide-up stagger-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Transactions Today</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {todayTransactions.length || 24}
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-accent" />
            </div>
          </div>
        </div>

        {/* Average Order */}
        <div className="kpi-card animate-slide-up stagger-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Average Order</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {formatCurrency(1070)}
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center">
              <ShoppingCart className="w-7 h-7 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="pos-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/pos"
            className="flex flex-col items-center justify-center p-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md hover:shadow-lg group"
          >
            <ShoppingCart className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
            <span className="font-semibold">New Sale</span>
          </Link>
          <Link
            to="/transactions"
            className="flex flex-col items-center justify-center p-6 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all group"
          >
            <Clock className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
            <span className="font-semibold">Recent Sales</span>
          </Link>
          <Link
            to="/customers"
            className="flex flex-col items-center justify-center p-6 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all group"
          >
            <Smartphone className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
            <span className="font-semibold">Customers</span>
          </Link>
          <button
            className="flex flex-col items-center justify-center p-6 rounded-xl bg-mpesa/10 text-mpesa hover:bg-mpesa/20 transition-all group"
          >
            <Smartphone className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
            <span className="font-semibold">M-Pesa Check</span>
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="pos-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">My Recent Sales</h3>
          <Link to="/transactions" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {[
            { id: 'RCP-001', customer: 'Jane Muthoni', amount: 522, method: 'mpesa', time: '2 min ago' },
            { id: 'RCP-002', customer: 'Walk-in', amount: 304.8, method: 'cash', time: '15 min ago' },
            { id: 'RCP-003', customer: 'David Kipchoge', amount: 1342, method: 'mpesa', time: '45 min ago' },
            { id: 'RCP-004', customer: 'Sarah Akinyi', amount: 754, method: 'card', time: '1 hour ago' },
            { id: 'RCP-005', customer: 'Walk-in', amount: 165, method: 'cash', time: '1.5 hours ago' },
          ].map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  tx.method === 'mpesa' ? 'bg-mpesa/10' : 
                  tx.method === 'cash' ? 'bg-accent/10' : 'bg-blue-100'
                }`}>
                  {tx.method === 'mpesa' ? <Smartphone className="w-6 h-6 text-mpesa" /> :
                   tx.method === 'cash' ? <Banknote className="w-6 h-6 text-accent" /> :
                   <CreditCard className="w-6 h-6 text-blue-500" />}
                </div>
                <div>
                  <p className="font-medium text-foreground">{tx.customer}</p>
                  <p className="text-sm text-muted-foreground">{tx.id} • {tx.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-foreground">{formatCurrency(tx.amount)}</p>
                <p className="text-xs text-muted-foreground capitalize">{tx.method}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shift Summary */}
      <div className="pos-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Shift Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-xl bg-mpesa/10">
            <Smartphone className="w-6 h-6 mx-auto text-mpesa mb-2" />
            <p className="text-2xl font-bold text-foreground">{formatCurrency(14850)}</p>
            <p className="text-sm text-muted-foreground">M-Pesa</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-accent/10">
            <Banknote className="w-6 h-6 mx-auto text-accent mb-2" />
            <p className="text-2xl font-bold text-foreground">{formatCurrency(8200)}</p>
            <p className="text-sm text-muted-foreground">Cash</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-blue-100">
            <CreditCard className="w-6 h-6 mx-auto text-blue-500 mb-2" />
            <p className="text-2xl font-bold text-foreground">{formatCurrency(2630)}</p>
            <p className="text-sm text-muted-foreground">Card</p>
          </div>
        </div>
      </div>
    </div>
  );
}
