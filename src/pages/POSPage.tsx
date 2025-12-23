import { useState } from 'react';
import { useProductStore } from '@/stores/productStore';
import { useCartStore } from '@/stores/cartStore';
import { useTransactionStore } from '@/stores/transactionStore';
import { useAuthStore } from '@/stores/authStore';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  User,
  Smartphone,
  CreditCard,
  Banknote,
  X,
  Check,
  Loader2,
  Receipt,
  Percent,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { PaymentMethod, Customer } from '@/types';
import { toast } from 'sonner';

export default function POSPage() {
  const { user } = useAuthStore();
  const { categories, getFilteredProducts, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useProductStore();
  const {
    items,
    selectedCustomer,
    paymentMethod,
    addItem,
    removeItem,
    updateQuantity,
    setCustomer,
    setPaymentMethod,
    clearCart,
    getSubtotal,
    getTaxAmount,
    getTotal,
    getItemCount,
  } = useCartStore();
  const { customers, searchCustomers, initiateMpesaPayment, mpesaStatus, addTransaction } = useTransactionStore();

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const filteredProducts = getFilteredProducts();
  const filteredCustomers = searchCustomers(customerSearch);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    if (paymentMethod === 'mpesa' && !mpesaPhone) {
      toast.error('Please enter M-Pesa phone number');
      return;
    }

    setIsProcessing(true);

    if (paymentMethod === 'mpesa') {
      toast.info('STK Push sent to ' + mpesaPhone, {
        description: 'Waiting for customer to confirm...',
      });

      const success = await initiateMpesaPayment(mpesaPhone, getTotal());
      
      if (success) {
        setPaymentSuccess(true);
        completeTransaction();
      } else {
        toast.error('M-Pesa payment failed', {
          description: 'Please try again or use another payment method',
        });
        setIsProcessing(false);
      }
    } else {
      // Simulate card/cash payment
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setPaymentSuccess(true);
      completeTransaction();
    }
  };

  const completeTransaction = () => {
    addTransaction({
      items: items,
      subtotal: getSubtotal(),
      taxAmount: getTaxAmount(),
      discountAmount: 0,
      total: getTotal(),
      payment: {
        id: Date.now().toString(),
        method: paymentMethod!,
        amount: getTotal(),
        status: 'success',
        mpesaCode: paymentMethod === 'mpesa' ? `MPE${Date.now()}` : undefined,
        phone: mpesaPhone || undefined,
        createdAt: new Date(),
      },
      customerId: selectedCustomer?.id,
      cashierId: user?.id || '',
    });

    toast.success('Sale completed!', {
      description: `Receipt: RCP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}`,
    });

    setTimeout(() => {
      clearCart();
      setShowPaymentModal(false);
      setPaymentSuccess(false);
      setIsProcessing(false);
      setMpesaPhone('');
    }, 2000);
  };

  return (
    <div className="h-[calc(100vh-3rem)] flex gap-6 animate-fade-in">
      {/* Products Section */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products by name, SKU, or barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-base"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
              !selectedCategory
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            )}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addItem(product)}
                className="product-card text-left"
              >
                <div className="aspect-square bg-secondary/50 rounded-lg mb-3 flex items-center justify-center">
                  <span className="text-3xl opacity-50">📦</span>
                </div>
                <h4 className="font-medium text-foreground text-sm line-clamp-2 mb-1">
                  {product.name}
                </h4>
                <p className="text-xs text-muted-foreground mb-2">{product.sku}</p>
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-primary">
                    {formatCurrency(product.sellingPrice)}
                  </span>
                  <span className={cn(
                    'text-xs px-2 py-0.5 rounded-full',
                    product.stockCount > 10 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                  )}>
                    {product.stockCount}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 flex flex-col bg-card rounded-2xl border border-border shadow-lg">
        {/* Cart Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Current Sale</h2>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
              {getItemCount()} items
            </span>
          </div>

          {/* Customer Selection */}
          <button
            onClick={() => setShowCustomerModal(true)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-foreground">
                {selectedCustomer ? selectedCustomer.name : 'Walk-in Customer'}
              </p>
              {selectedCustomer && (
                <p className="text-xs text-muted-foreground">{selectedCustomer.phone}</p>
              )}
            </div>
            {selectedCustomer && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCustomer(null);
                }}
                className="p-1 hover:bg-destructive/10 rounded-full"
              >
                <X className="w-4 h-4 text-destructive" />
              </button>
            )}
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Receipt className="w-10 h-10 opacity-30" />
              </div>
              <p className="font-medium">No items in cart</p>
              <p className="text-sm">Click on products to add them</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="cart-item">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(item.product.sellingPrice)} × {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-background rounded-lg border border-border">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-2 hover:bg-secondary rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-2 hover:bg-secondary rounded-r-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary */}
        <div className="p-4 border-t border-border bg-secondary/30">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium text-foreground">{formatCurrency(getSubtotal())}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium text-foreground">{formatCurrency(getTaxAmount())}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
              <span className="text-foreground">Total</span>
              <span className="text-primary">{formatCurrency(getTotal())}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={clearCart}
              disabled={items.length === 0}
            >
              Clear
            </Button>
            <Button
              className="flex-[2] h-12 text-base font-semibold"
              onClick={() => setShowPaymentModal(true)}
              disabled={items.length === 0}
            >
              Pay {formatCurrency(getTotal())}
            </Button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Complete Payment</DialogTitle>
          </DialogHeader>

          {paymentSuccess ? (
            <div className="flex flex-col items-center py-8 animate-scale-in">
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <Check className="w-10 h-10 text-success" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Payment Successful!</h3>
              <p className="text-muted-foreground">Printing receipt...</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-secondary/50">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-primary">{formatCurrency(getTotal())}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Select Payment Method</p>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setPaymentMethod('mpesa')}
                      className={cn(
                        'payment-method-card',
                        paymentMethod === 'mpesa' && 'payment-method-card-active'
                      )}
                    >
                      <Smartphone className={cn(
                        'w-8 h-8 mb-2',
                        paymentMethod === 'mpesa' ? 'text-mpesa' : 'text-muted-foreground'
                      )} />
                      <span className="text-sm font-medium">M-Pesa</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('cash')}
                      className={cn(
                        'payment-method-card',
                        paymentMethod === 'cash' && 'payment-method-card-active'
                      )}
                    >
                      <Banknote className={cn(
                        'w-8 h-8 mb-2',
                        paymentMethod === 'cash' ? 'text-accent' : 'text-muted-foreground'
                      )} />
                      <span className="text-sm font-medium">Cash</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={cn(
                        'payment-method-card',
                        paymentMethod === 'card' && 'payment-method-card-active'
                      )}
                    >
                      <CreditCard className={cn(
                        'w-8 h-8 mb-2',
                        paymentMethod === 'card' ? 'text-blue-500' : 'text-muted-foreground'
                      )} />
                      <span className="text-sm font-medium">Card</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'mpesa' && (
                  <div className="animate-slide-up">
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Customer Phone Number
                    </label>
                    <Input
                      placeholder="+254 7XX XXX XXX"
                      value={mpesaPhone}
                      onChange={(e) => setMpesaPhone(e.target.value)}
                      className="h-12"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      STK Push will be sent to this number
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowPaymentModal(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </Button>
                <Button
                  className={cn(
                    'flex-1 h-12',
                    paymentMethod === 'mpesa' && 'pos-button-mpesa'
                  )}
                  onClick={handlePayment}
                  disabled={!paymentMethod || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Pay ${formatCurrency(getTotal())}`
                  )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Customer Selection Modal */}
      <Dialog open={showCustomerModal} onOpenChange={setShowCustomerModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Select Customer</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name or phone..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="max-h-64 overflow-y-auto space-y-2">
              {filteredCustomers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setCustomer(customer);
                    setShowCustomerModal(false);
                    setCustomerSearch('');
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{customer.name}</p>
                    <p className="text-sm text-muted-foreground">{customer.phone}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      {customer.points} pts
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setCustomer(null);
                setShowCustomerModal(false);
                setCustomerSearch('');
              }}
            >
              Continue as Walk-in Customer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
