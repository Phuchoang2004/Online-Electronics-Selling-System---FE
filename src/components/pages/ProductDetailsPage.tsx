import { useState } from 'react';
import { Product } from '../../types';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Star, ShoppingCart, Shield, Truck, CheckCircle } from 'lucide-react';
import { ProductCard } from '../ProductCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProductDetailsPageProps {
  product: Product;
  relatedProducts: Product[];
  onAddToCart: (product: Product) => void;
  onNavigate: (page: string, data?: any) => void;
}

export function ProductDetailsPage({ product, relatedProducts, onAddToCart, onNavigate }: ProductDetailsPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const images = product.images || [product.image];
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <span onClick={() => onNavigate('home')} className="cursor-pointer hover:text-blue-600">Home</span>
          <span>/</span>
          <span onClick={() => onNavigate('products')} className="cursor-pointer hover:text-blue-600">{product.category}</span>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div>
            <div className="bg-white rounded-xl overflow-hidden mb-4 aspect-square border border-gray-100">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`bg-white rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${
                      selectedImage === idx ? 'border-blue-600' : 'border-gray-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div>
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-sm text-gray-600">{product.model}</p>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`size-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-900 font-medium">{product.rating}</span>
              </div>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>
            
            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-3xl font-bold text-blue-600">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                    <Badge className="bg-red-500">Save {discountPercent}%</Badge>
                  </>
                )}
              </div>
              
              {product.stock > 0 ? (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="size-5" />
                  <span>In Stock ({product.stock} available)</span>
                </div>
              ) : (
                <div className="text-red-600">Out of Stock</div>
              )}
            </div>
            
            {/* Description */}
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-50"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-200">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-gray-50"
                >
                  +
                </button>
              </div>
              
              <Button
                onClick={() => onAddToCart(product)}
                disabled={product.stock === 0}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                <ShoppingCart className="size-5 mr-2" />
                Add to Cart
              </Button>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Shield className="size-6 text-blue-600" />
                <div>
                  <p className="text-gray-900 font-medium">{product.warranty} Warranty</p>
                  <p className="text-sm text-gray-600">Full manufacturer warranty</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Truck className="size-6 text-blue-600" />
                <div>
                  <p className="text-gray-900 font-medium">Free Shipping</p>
                  <p className="text-sm text-gray-600">On orders over $100</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Specifications */}
        <div className="bg-white rounded-xl p-8 mb-16 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex py-3 border-b border-gray-100">
                <span className="text-gray-600 w-40 flex-shrink-0">{key}</span>
                <span className="text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onViewDetails={(product) => onNavigate('product-details', { productId: product.id })}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
