import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight, Lock } from 'lucide-react';
import useStore from '../store';
import PaymentModal from './PaymentModal';

export default function Cart() {
  const [showPayment, setShowPayment] = useState(false);
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal, 
    getCartCount,
    clearCart 
  } = useStore();

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 30;
  const total = subtotal + shipping;

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
              <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-min-black/80 backdrop-blur-sm z-50"
            />

            {/* Cart Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-min-gray-900 border-l border-min-gray-400 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-lux-gray">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-min-gray-600" />
                  <h2 className="font-display text-xl text-min-black">Shopping Cart</h2>
                  <span className="bg-min-gray-600 text-white text-xs font-bold px-2 py-1">
                    {getCartCount()}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-lux-gray rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-lux-light" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingBag className="w-16 h-16 text-lux-gray mb-4" />
                    <p className="text-lux-silver text-lg mb-2">Your cart is empty</p>
                    <p className="text-lux-silver/60 text-sm mb-6">Discover our exclusive pieces</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-3 bg-lux-gold text-lux-black font-mono text-sm hover:bg-white transition-colors"
                    >
                      CONTINUE SHOPPING
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex gap-4 p-4 bg-lux-black border border-lux-gray group"
                      >
                        {/* Image */}
                        <div className="w-24 h-24 bg-lux-gray flex-shrink-0 overflow-hidden">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lux-light font-medium text-sm truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-lux-silver/60 text-xs mt-1">
                            {item.color} / {item.size}
                          </p>
                          <p className="text-lux-gold font-display mt-1">
                            GH₵ {item.product.price.toLocaleString()}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                              className="p-1 hover:bg-lux-gray rounded transition-colors"
                            >
                              <Minus className="w-4 h-4 text-lux-silver" />
                            </button>
                            <span className="text-lux-light font-mono w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                              className="p-1 hover:bg-lux-gray rounded transition-colors"
                            >
                              <Plus className="w-4 h-4 text-lux-silver" />
                            </button>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                          className="p-2 opacity-0 group-hover:opacity-100 hover:text-lux-accent transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="border-t border-lux-gray p-6 space-y-4">
                  {/* Summary */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-lux-silver">Subtotal</span>
                      <span className="text-lux-light">GH₵ {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-lux-silver">Shipping</span>
                      <span className="text-lux-light">
                        {shipping === 0 ? 'FREE' : `GH₵ ${shipping}`}
                      </span>
                    </div>
                    {shipping === 0 && (
                      <p className="text-lux-gold text-xs">You qualify for free shipping!</p>
                    )}
                    <div className="flex justify-between pt-2 border-t border-lux-gray">
                      <span className="text-lux-light font-medium">Total</span>
                      <span className="text-lux-gold font-display text-xl">
                        GH₵ {total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={() => setShowPayment(true)}
                    className="w-full py-4 bg-lux-gold text-lux-black font-mono text-sm font-bold hover:bg-white transition-colors flex items-center justify-center gap-2"
                  >
                    PROCEED TO CHECKOUT
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-lux-silver/60 text-xs">
                    <Lock className="w-3 h-3" />
                    <span>Secure checkout with MTN MoMo & Telecel</span>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      {showPayment && (
        <PaymentModal
          amount={total}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            clearCart();
            setIsCartOpen(false);
            setShowPayment(false);
          }}
        />
      )}
    </>
  );
}
