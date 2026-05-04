import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw, 
  Package,
  ChevronRight,
  Minus,
  Plus,
  Sparkles,
  Check,
  AlertCircle
} from 'lucide-react';
import useStore from '../store';
import Product3DViewer from '../components/Product3DViewer';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist } = useStore();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [show3D, setShow3D] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const product = products.find(p => p.id === id);
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== id)
    .slice(0, 4);
  const isWishlisted = product ? isInWishlist(product.id) : false;

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-lux-black flex items-center justify-center pt-32">
        <div className="text-center">
          <Package className="w-16 h-16 text-lux-gray mx-auto mb-4" />
          <h1 className="text-lux-light text-2xl mb-2">Product Not Found</h1>
          <button
            onClick={() => navigate('/shop')}
            className="mt-4 px-6 py-3 bg-lux-gold text-lux-black font-mono text-sm"
          >
            BACK TO SHOP
          </button>
        </div>
      </div>
    );
  }

  const isOutOfStock = !product.inStock || product.stockCount === 0;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    
    addToCart({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };



  return (
    <div className="min-h-screen bg-lux-black pt-32 pb-24">
      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 lg:px-12 mb-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-lux-silver/60">
          <button onClick={() => navigate('/')} className="hover:text-lux-gold">Home</button>
          <ChevronRight className="w-4 h-4" />
          <button onClick={() => navigate('/shop')} className="hover:text-lux-gold">Shop</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-lux-light">{product.name}</span>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative aspect-square bg-lux-charcoal overflow-hidden group">
                {product.isLimited && (
                  <span className="absolute top-4 left-4 z-10 limited-badge flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Limited Edition
                  </span>
                )}
                {hasDiscount && (
                  <span className="absolute top-4 right-4 z-10 bg-lux-gold text-lux-black text-sm font-bold px-3 py-1">
                    -{discountPercentage}%
                  </span>
                )}
                
                {isOutOfStock && (
                  <div className="out-of-stock-overlay">
                    <span className="text-lux-light font-display text-2xl">Out of Stock</span>
                  </div>
                )}

                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* 3D View Button */}
                {product.images.length > 1 && (
                  <button
                    onClick={() => setShow3D(true)}
                    className="absolute bottom-4 right-4 px-4 py-2 bg-lux-black/80 text-lux-light text-sm font-mono flex items-center gap-2 hover:bg-lux-gold hover:text-lux-black transition-colors"
                  >
                    <Package className="w-4 h-4" />
                    3D VIEW
                  </button>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 border-2 overflow-hidden transition-colors ${
                        selectedImage === idx ? 'border-lux-gold' : 'border-lux-gray hover:border-lux-silver'
                      }`}
                    >
                      <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Category */}
              <div className="flex items-center gap-2">
                <span className="text-lux-gold font-mono text-sm uppercase">{product.category}</span>
                <span className="text-lux-gray">/</span>
                <span className="text-lux-silver text-sm capitalize">{product.subcategory}</span>
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl sm:text-4xl text-lux-light">{product.name}</h1>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-lux-gold font-display text-3xl">
                  GH₵ {product.price.toLocaleString()}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-lux-silver/40 text-xl line-through">
                      GH₵ {product.originalPrice?.toLocaleString()}
                    </span>
                    <span className="bg-lux-accent text-white text-xs font-bold px-2 py-1">
                      SAVE GH₵ {(product.originalPrice! - product.price).toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-lux-silver leading-relaxed">{product.description}</p>

              {/* Stock Info */}
              {product.isLimited && (
                <div className="bg-lux-accent/10 border border-lux-accent/30 p-4">
                  <div className="flex items-center gap-2 text-lux-accent mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-medium">Limited Edition</span>
                  </div>
                  <div className="w-full bg-lux-gray h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-lux-accent h-full transition-all"
                      style={{ width: `${(product.soldCount / (product.limitedCount || 1)) * 100}%` }}
                    />
                  </div>
                  <p className="text-lux-silver text-sm mt-2">
                    {product.limitedCount! - product.soldCount} of {product.limitedCount} remaining
                  </p>
                </div>
              )}

              {product.stockCount <= 5 && product.stockCount > 0 && (
                <div className="flex items-center gap-2 text-lux-accent">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">Only {product.stockCount} left in stock!</span>
                </div>
              )}

              {/* Color Selection */}
              {product.colors.length > 0 && (
                <div>
                  <label className="text-lux-light text-sm font-medium mb-3 block">
                    Color: <span className="text-lux-silver">{selectedColor}</span>
                  </label>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border text-sm transition-colors ${
                          selectedColor === color
                            ? 'bg-lux-gold border-lux-gold text-lux-black'
                            : 'border-lux-gray text-lux-silver hover:border-lux-gold'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes.length > 0 && (
                <div>
                  <label className="text-lux-light text-sm font-medium mb-3 block">
                    Size: <span className="text-lux-silver">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 border font-medium transition-colors ${
                          selectedSize === size
                            ? 'bg-lux-gold border-lux-gold text-lux-black'
                            : 'border-lux-gray text-lux-silver hover:border-lux-gold'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="text-lux-light text-sm font-medium mb-3 block">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 border border-lux-gray flex items-center justify-center text-lux-silver hover:border-lux-gold hover:text-lux-light transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-16 text-center text-lux-light font-mono text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 border border-lux-gray flex items-center justify-center text-lux-silver hover:border-lux-gold hover:text-lux-light transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-4 font-mono font-bold flex items-center justify-center gap-2 transition-all ${
                    isOutOfStock
                      ? 'bg-lux-gray text-lux-silver cursor-not-allowed'
                      : isAdded
                      ? 'bg-green-500 text-white'
                      : 'bg-lux-gold text-lux-black hover:bg-white'
                  }`}
                >
                  {isOutOfStock ? (
                    'OUT OF STOCK'
                  ) : isAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      ADDED!
                    </>
                  ) : (
                    'ADD TO CART'
                  )}
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-14 h-14 border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? 'bg-lux-accent border-lux-accent text-white'
                      : 'border-lux-gray text-lux-silver hover:border-lux-gold hover:text-lux-gold'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
                <button className="w-14 h-14 border border-lux-gray flex items-center justify-center text-lux-silver hover:border-lux-gold hover:text-lux-gold transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-lux-gray">
                <div className="text-center">
                  <Truck className="w-6 h-6 text-lux-gold mx-auto mb-2" />
                  <p className="text-lux-silver text-xs">Free Delivery over GH₵ 500</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-lux-gold mx-auto mb-2" />
                  <p className="text-lux-silver text-xs">Secure Payment</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 text-lux-gold mx-auto mb-2" />
                  <p className="text-lux-silver text-xs">7-Day Returns</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4">
                {product.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-lux-charcoal text-lux-silver text-xs">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-24">
              <h2 className="font-display text-2xl text-lux-light mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {relatedProducts.map((p, idx) => (
                  <ProductCard key={p.id} product={p} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3D Viewer Modal */}
      {show3D && (
        <Product3DViewer
          images={product.images}
          productName={product.name}
          onClose={() => setShow3D(false)}
        />
      )}
    </div>
  );
}
