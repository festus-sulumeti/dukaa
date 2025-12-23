import { useState } from 'react';
import { useProductStore } from '@/stores/productStore';
import { Search, Plus, Package, Edit, Trash2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ProductsPage() {
  const { products, categories, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useProductStore();
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 0 }).format(value);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || p.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">{products.length} products in inventory</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-12 h-12" />
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all', selectedCategory === cat.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80')}>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="pos-card p-4">
            <div className="aspect-square bg-secondary/50 rounded-xl mb-4 flex items-center justify-center">
              <Package className="w-12 h-12 text-muted-foreground/30" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{product.sku}</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-primary">{formatCurrency(product.sellingPrice)}</span>
              <span className={cn('text-xs px-2 py-1 rounded-full', product.stockCount > 10 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning')}>
                {product.stockCount} in stock
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-1"><Edit className="w-3 h-3" /> Edit</Button>
              <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10"><Trash2 className="w-3 h-3" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
