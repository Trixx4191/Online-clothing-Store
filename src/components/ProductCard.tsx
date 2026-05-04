import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Package, Sparkles } from 'lucide-react';
import type { Product } from '../types';
import useStore from '../store';
import Product3DViewer from './Product3DViewer';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [show3D, setShow3D] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useStore();
  const isWishlisted = isInWishlist(product.id);
  const isOutOfStock = !product.inStock || product.stockCount === 0;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    
    addToCart({
      product,
      quantity: 1,
      size: product.sizes[0] || 'M',
      color: product.colors[0] || 'Default',
    });
    setIsCartOpen(true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = `/product/${product.id}`;
  };

  const handle3DView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShow3D(true);
  };

  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {product.isLimited && (
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="limited-badge flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              Limited
            </motion.span>
          )}
          {hasDiscount && (
            <span className="bg-min-gray-600 text-white text-xs font-bold px-2 py-1">
              -{discountPercentage}%
            </span>
          )}
          {product.featured && (
            <span className="bg-min-gray-600 text-white text-xs font-bold px-2 py-1">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-300 ${
            isWishlisted
              ? 'bg-min-gray-600 text-white'
              : 'bg-min-black/50 text-min-black opacity-0 group-hover:opacity-100 hover:bg-min-gray-600'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-min-gray-900 img-zoom">
          <img
            src={product.images[selectedImage] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />

          {/* Out of Stock Overlay */}
          {isOutOfStock && (
            <div className="out-of-stock-overlay">
              <div className="text-center">
                <Package className="w-12 h-12 text-min-gray-400 mx-auto mb-2" />
                <span className="text-min-black font-display text-xl">Out of Stock</span>
                {product.stockCount === 0 && (
                  <p className="text-min-gray-400/60 text-sm mt-1">Check back soon</p>
                )}
              </div>
            </div>
          )}

          {/* Hover Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-min-black/80 via-transparent to-transparent flex flex-col justify-end p-4"
          >
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 py-3 px-4 font-mono text-sm flex items-center justify-center gap-2 transition-all ${
                  isOutOfStock
                    ? 'bg-min-gray-400 text-min-gray-400/50 cursor-not-allowed'
                    : 'bg-min-gray-600 text-white hover:bg-white hover:text-min-black'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {isOutOfStock ? 'SOLD OUT' : 'ADD TO CART'}
              </button>
              
              {product.images.length > 1 && (
                <button
                  onClick={handle3DView}
                  className="p-3 bg-min-gray-900 border border-min-gray-400 hover:border-min-gray-600 text-min-black transition-all"
                >
                  <Package className="w-4 h-4" />
                </button>
              )}
              
              <button
                onClick={handleQuickView}
                className="p-3 bg-min-gray-900 border border-min-gray-400 hover:border-min-gray-600 text-min-black transition-all"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            {/* Image Dots */}
            {product.images.length > 1 && (
              <div className="flex justify-center gap-1 mt-3">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(idx);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      selectedImage === idx ? 'bg-min-gray-600 w-4' : 'bg-min-gray-400/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* Stock Warning */}
          {product.stockCount > 0 && product.stockCount <= 3 && (
            <div className="absolute bottom-0 left-0 right-0 bg-min-gray-600/90 text-white text-xs py-1 text-center font-mono">
              Only {product.stockCount} left!
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-min-black font-medium text-sm leading-tight line-clamp-2 group-hover:text-min-gray-600 transition-colors">
              {product.name}
            </h3>
          </div>
          
          <p className="text-min-gray-600/60 text-xs capitalize">
            {product.category} / {product.subcategory}
          </p>

          <div className="flex items-center gap-2">
            <span className="text-min-gray-600 font-display text-lg">
              GH₵ {product.price.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-min-gray-400/40 text-sm line-through">
                GH₵ {product.originalPrice?.toLocaleString()}
              </span>
            )}
          </div>

          {/* Sizes */}
          <div className="flex gap-1">
            {product.sizes.slice(0, 4).map((size) => (
              <span
                key={size}
                className="text-xs text-min-gray-400/50 border border-min-gray-400 px-2 py-0.5"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-xs text-min-gray-400/50 px-1">
                +{product.sizes.length - 4}
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* 3D Viewer Modal */}
      {show3D && (
        <Product3DViewer
          images={product.images}
          productName={product.name}
          onClose={() => setShow3D(false)}
        />
      )}
    </>
  );
}

