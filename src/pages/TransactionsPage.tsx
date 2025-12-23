import { useState } from 'react';
import { useTransactionStore } from '@/stores/transactionStore';
import { Search, Calendar, Smartphone, Banknote, CreditCard, Download, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function TransactionsPage() {
  const { transactions } = useTransactionStore();
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState<string | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 0 }).format(value);
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = !search || t.receiptNumber.toLowerCase().includes(search.toLowerCase());
    const matchesMethod = !methodFilter || t.payment.method === methodFilter;
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground">{transactions.length} total transactions</p>
        </div>
        <Button variant="outline" className="gap-2"><Download className="w-4 h-4" /> Export CSV</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input placeholder="Search by receipt number..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-12 h-12" />
        </div>
        <div className="flex gap-2">
          {['mpesa', 'cash', 'card'].map((method) => (
            <button key={method} onClick={() => setMethodFilter(methodFilter === method ? null : method)}
              className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                methodFilter === method ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80')}>
              {method === 'mpesa' && <Smartphone className="w-4 h-4" />}
              {method === 'cash' && <Banknote className="w-4 h-4" />}
              {method === 'card' && <CreditCard className="w-4 h-4" />}
              {method.charAt(0).toUpperCase() + method.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="pos-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary/50">
            <tr>
              <th className="text-left p-4 text-sm font-semibold text-foreground">Receipt</th>
              <th className="text-left p-4 text-sm font-semibold text-foreground">Date</th>
              <th className="text-left p-4 text-sm font-semibold text-foreground">Payment</th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">Amount</th>
              <th className="text-right p-4 text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((tx) => (
              <tr key={tx.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                <td className="p-4 font-medium text-foreground">{tx.receiptNumber}</td>
                <td className="p-4 text-muted-foreground">{new Date(tx.createdAt).toLocaleDateString('en-KE')}</td>
                <td className="p-4">
                  <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                    tx.payment.method === 'mpesa' ? 'bg-mpesa/10 text-mpesa' :
                    tx.payment.method === 'cash' ? 'bg-accent/10 text-accent' : 'bg-blue-100 text-blue-600')}>
                    {tx.payment.method === 'mpesa' && <Smartphone className="w-3 h-3" />}
                    {tx.payment.method === 'cash' && <Banknote className="w-3 h-3" />}
                    {tx.payment.method === 'card' && <CreditCard className="w-3 h-3" />}
                    {tx.payment.method.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 text-right font-bold text-foreground">{formatCurrency(tx.total)}</td>
                <td className="p-4 text-right">
                  <Button variant="ghost" size="sm"><Printer className="w-4 h-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
