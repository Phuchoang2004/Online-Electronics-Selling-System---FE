import { useState } from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { SlidersHorizontal } from 'lucide-react';

interface ProductListingPageProps {
  products: Product[];
  onNavigate: (page: string, data?: any) => void;
  onAddToCart: (product: Product) => void;
  initialCategory?: string;
}

export function ProductListingPage({ products, onNavigate, onAddToCart, initialCategory }: ProductListingPageProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [selectedWarranty, setSelectedWarranty] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(true);
  
  // Get unique brands
  const brands = Array.from(new Set(products.map(p => p.brand)));
  const warranties = Array.from(new Set(products.map(p => p.warranty)));
  
  // Filter products
  let filteredProducts = products.filter(p => {
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
    if (selectedWarranty.length > 0 && !selectedWarranty.includes(p.warranty)) return false;
    if (initialCategory && p.category !== initialCategory) return false;
    return true;
  });
  
  // Sort products
  filteredProducts = filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'newest': return b.releaseYear - a.releaseYear;
      case 'popular': return b.reviews - a.reviews;
      default: return 0;
    }
  });
  
  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };
  
  const toggleWarranty = (warranty: string) => {
    setSelectedWarranty(prev =>
      prev.includes(warranty) ? prev.filter(w => w !== warranty) : [...prev, warranty]
    );
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              {initialCategory || 'All Products'}
            </h1>
            <p className="text-gray-600">{filteredProducts.length} products found</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="size-4 mr-2" />
              Filters
            </Button>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-gray-900 font-semibold mb-4">Filters</h3>
                
                {/* Brand Filter */}
                <div className="mb-6">
                  <h4 className="text-gray-900 font-medium mb-3">Brand</h4>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <div key={brand} className="flex items-center">
                        <Checkbox
                          id={`brand-${brand}`}
                          checked={selectedBrands.includes(brand)}
                          onCheckedChange={() => toggleBrand(brand)}
                        />
                        <Label htmlFor={`brand-${brand}`} className="ml-2 text-sm cursor-pointer">
                          {brand}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-gray-900 font-medium mb-3">Price Range</h4>
                  <Slider
                    min={0}
                    max={3000}
                    step={100}
                    value={priceRange}
                    onValueChange={(value) => setPriceRange(value as [number, number])}
                    className="mb-3"
                  />
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
                
                {/* Warranty Filter */}
                <div className="mb-6">
                  <h4 className="text-gray-900 font-medium mb-3">Warranty</h4>
                  <div className="space-y-2">
                    {warranties.map((warranty) => (
                      <div key={warranty} className="flex items-center">
                        <Checkbox
                          id={`warranty-${warranty}`}
                          checked={selectedWarranty.includes(warranty)}
                          onCheckedChange={() => toggleWarranty(warranty)}
                        />
                        <Label htmlFor={`warranty-${warranty}`} className="ml-2 text-sm cursor-pointer">
                          {warranty}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedBrands([]);
                    setPriceRange([0, 3000]);
                    setSelectedWarranty([]);
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            </aside>
          )}
          
          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <p className="text-gray-500">No products found matching your filters</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedBrands([]);
                    setPriceRange([0, 3000]);
                    setSelectedWarranty([]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onViewDetails={(product) => onNavigate('product-details', { productId: product.id })}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
