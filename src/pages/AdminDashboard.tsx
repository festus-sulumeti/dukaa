import { useAuthStore } from '@/stores/authStore';
import { useTransactionStore } from '@/stores/transactionStore';
import { useProductStore } from '@/stores/productStore';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowRight,
  Smartphone,
  CreditCard,
  Banknote,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const salesData = [
  { name: 'Mon', sales: 12500, transactions: 24 },
  { name: 'Tue', sales: 18200, transactions: 32 },
  { name: 'Wed', sales: 15800, transactions: 28 },
  { name: 'Thu', sales: 21000, transactions: 38 },
  { name: 'Fri', sales: 28500, transactions: 52 },
  { name: 'Sat', sales: 35200, transactions: 68 },
  { name: 'Sun', sales: 22100, transactions: 42 },
];

const paymentMethodData = [
  { name: 'M-Pesa', value: 58, color: 'hsl(145, 63%, 42%)' },
  { name: 'Cash', value: 32, color: 'hsl(38, 92%, 50%)' },
  { name: 'Card', value: 10, color: 'hsl(220, 70%, 50%)' },
];

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { getTodaySales, getTodayTransactions, customers } = useTransactionStore();
  const { products, getLowStockProducts } = useProductStore();

  const todaySales = getTodaySales();
  const todayTransactions = getTodayTransactions();
  const lowStockProducts = getLowStockProducts();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your store today
          </p>
        </div>
        <Link
          to="/pos"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
        >
          <ShoppingCart className="w-5 h-5" />
          New Sale
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Sales */}
        <div className="kpi-card animate-slide-up stagger-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Today's Sales</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {formatCurrency(todaySales || 25680)}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <span className="stat-badge stat-badge-success">
                  <TrendingUp className="w-3 h-3" />
                  +12.5%
                </span>
                <span className="text-xs text-muted-foreground">vs yesterday</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="kpi-card animate-slide-up stagger-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Transactions</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {todayTransactions.length || 48}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <span className="stat-badge stat-badge-success">
                  <TrendingUp className="w-3 h-3" />
                  +8.2%
                </span>
                <span className="text-xs text-muted-foreground">vs yesterday</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        {/* Customers */}
        <div className="kpi-card animate-slide-up stagger-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Customers</p>
              <p className="text-2xl font-bold text-foreground mt-1">{customers.length}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="stat-badge stat-badge-success">
                  <TrendingUp className="w-3 h-3" />
                  +3
                </span>
                <span className="text-xs text-muted-foreground">this week</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="kpi-card animate-slide-up stagger-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Low Stock Items</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {lowStockProducts.length}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <span className="stat-badge stat-badge-warning">
                  <Package className="w-3 h-3" />
                  Needs attention
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-warning" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 pos-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Sales Trend</h3>
              <p className="text-sm text-muted-foreground">Weekly performance</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-primary" />
                Sales (KES)
              </span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: 'hsl(220, 10%, 46%)', fontSize: 12 }}
                  axisLine={{ stroke: 'hsl(220, 13%, 91%)' }}
                />
                <YAxis
                  tick={{ fill: 'hsl(220, 10%, 46%)', fontSize: 12 }}
                  axisLine={{ stroke: 'hsl(220, 13%, 91%)' }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(0, 0%, 100%)',
                    border: '1px solid hsl(220, 13%, 91%)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value: number) => [formatCurrency(value), 'Sales']}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(160, 84%, 39%)"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods Chart */}
        <div className="pos-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">Payment Methods</h3>
            <p className="text-sm text-muted-foreground">This week's breakdown</p>
          </div>
          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentMethodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {paymentMethodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-mpesa" />
                <span className="text-sm text-foreground">M-Pesa</span>
              </div>
              <span className="text-sm font-semibold text-foreground">58%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Banknote className="w-4 h-4 text-accent" />
                <span className="text-sm text-foreground">Cash</span>
              </div>
              <span className="text-sm font-semibold text-foreground">32%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-foreground">Card</span>
              </div>
              <span className="text-sm font-semibold text-foreground">10%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="pos-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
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
            ].map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    tx.method === 'mpesa' ? 'bg-mpesa/10' : 
                    tx.method === 'cash' ? 'bg-accent/10' : 'bg-blue-100'
                  }`}>
                    {tx.method === 'mpesa' ? <Smartphone className="w-5 h-5 text-mpesa" /> :
                     tx.method === 'cash' ? <Banknote className="w-5 h-5 text-accent" /> :
                     <CreditCard className="w-5 h-5 text-blue-500" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{tx.customer}</p>
                    <p className="text-xs text-muted-foreground">{tx.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{formatCurrency(tx.amount)}</p>
                  <p className="text-xs text-muted-foreground">{tx.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="pos-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Top Products</h3>
            <Link to="/products" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Coca-Cola 500ml', sold: 156, revenue: 7800 },
              { name: 'Safaricom Airtime 100', sold: 142, revenue: 14200 },
              { name: 'Brookside Milk 500ml', sold: 98, revenue: 6370 },
              { name: 'Supa Loaf Bread', sold: 87, revenue: 4785 },
              { name: 'Tusker Lager 500ml', sold: 65, revenue: 13000 },
            ].map((product, index) => (
              <div key={product.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.sold} units sold</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-foreground">{formatCurrency(product.revenue)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
