import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Shield, Check, Loader2, AlertCircle } from 'lucide-react';
import useStore from '../store';

interface PaymentModalProps {
  amount: number;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentStep = 'provider' | 'details' | 'processing' | 'success' | 'error';
type Provider = 'mtn' | 'telecel' | 'vodafone';

export default function PaymentModal({ amount, onClose, onSuccess }: PaymentModalProps) {
  const [step, setStep] = useState<PaymentStep>('provider');
  const [provider, setProvider] = useState<Provider | null>(null);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const { user, addOrder, cart, getCartTotal } = useStore();

  const providers: { id: Provider; name: string; color: string; logo: string }[] = [
    { id: 'mtn', name: 'MTN MoMo', color: '#ffcc00', logo: 'M' },
    { id: 'telecel', name: 'Telecel Cash', color: '#0066cc', logo: 'T' },
    { id: 'vodafone', name: 'Vodafone Cash', color: '#e60000', logo: 'V' },
  ];

  const handleProviderSelect = (p: Provider) => {
    setProvider(p);
    setStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number
    const phoneRegex = /^0[235][0-9]{8}$/;
    if (!phoneRegex.test(phone)) {
      setError('Please enter a valid Ghana phone number');
      return;
    }

    setError('');
    setStep('processing');

    // Simulate payment processing
    setTimeout(() => {
      // Create order
      const order = {
        id: `ORD-${Date.now()}`,
        userId: user?.id || 'guest',
        items: cart,
        total: amount,
        // amount already includes shipping, so derive it from the cart subtotal
        shipping: getCartTotal() > 500 ? 0 : 30,
        status: 'confirmed' as const,
        paymentStatus: 'completed' as const,
        paymentMethod: (provider === 'mtn' ? 'momo' : provider === 'telecel' ? 'telecel' : 'card') as 'momo' | 'telecel' | 'card',
        paymentPhone: phone,
        shippingAddress: user?.addresses?.find(a => a.isDefault) || ({} as any),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addOrder(order);
      setStep('success');

      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-lux-black/90 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md bg-lux-charcoal border border-lux-gray"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-lux-gray">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-lux-gold" />
            <div>
              <h2 className="font-display text-lg text-lux-light">Secure Payment</h2>
              <p className="text-lux-silver/60 text-xs">Ghana Mobile Money</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-lux-gray rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-lux-light" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {/* Provider Selection */}
            {step === 'provider' && (
              <motion.div
                key="provider"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="text-center mb-6">
                  <p className="text-lux-silver text-sm">Amount to pay</p>
                  <p className="text-lux-gold font-display text-3xl">GH₵ {amount.toLocaleString()}</p>
                </div>

                <p className="text-lux-light text-sm mb-4">Select payment provider</p>
                <div className="space-y-3">
                  {providers.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleProviderSelect(p.id)}
                      className="w-full p-4 bg-lux-black border border-lux-gray hover:border-lux-gold transition-all flex items-center gap-4 group"
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-lux-black font-bold text-xl"
                        style={{ backgroundColor: p.color }}
                      >
                        {p.logo}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-lux-light font-medium">{p.name}</p>
                        <p className="text-lux-silver/60 text-xs">Instant payment</p>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-lux-gray group-hover:border-lux-gold transition-colors" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Phone Details */}
            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button
                  onClick={() => setStep('provider')}
                  className="text-lux-silver text-sm mb-4 hover:text-lux-gold transition-colors"
                >
                  ← Back to providers
                </button>

                <div className="text-center mb-6">
                  <p className="text-lux-silver text-sm">Paying with</p>
                  <p className="text-lux-light font-medium">
                    {providers.find(p => p.id === provider)?.name}
                  </p>
                  <p className="text-lux-gold font-display text-2xl mt-2">GH₵ {amount.toLocaleString()}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-lux-silver text-sm mb-2">
                      Mobile Money Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="024 000 0000"
                        className="w-full bg-lux-black border border-lux-gray text-lux-light pl-12 pr-4 py-3 focus:border-lux-gold outline-none transition-colors"
                        maxLength={10}
                      />
                    </div>
                    <p className="text-lux-silver/50 text-xs mt-2">
                      Enter the number registered with your mobile money account
                    </p>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-lux-accent text-sm bg-lux-accent/10 p-3"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors"
                  >
                    PAY GH₵ {amount.toLocaleString()}
                  </button>
                </form>

                <div className="mt-4 flex items-center justify-center gap-2 text-lux-silver/50 text-xs">
                  <Shield className="w-3 h-3" />
                  <span>Secured by SSL encryption</span>
                </div>
              </motion.div>
            )}

            {/* Processing */}
            {step === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0"
                  >
                    <Loader2 className="w-20 h-20 text-lux-gold" />
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lux-gold font-bold text-lg">
                      {providers.find(p => p.id === provider)?.logo}
                    </span>
                  </div>
                </div>
                <p className="text-lux-light text-lg mb-2">Processing payment...</p>
                <p className="text-lux-silver/60 text-sm">
                  Please check your phone and approve the prompt
                </p>
              </motion.div>
            )}

            {/* Success */}
            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10 }}
                  className="w-20 h-20 bg-lux-gold rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Check className="w-10 h-10 text-lux-black" />
                </motion.div>
                <p className="text-lux-gold font-display text-2xl mb-2">Payment Successful!</p>
                <p className="text-lux-silver text-sm">
                  Your order has been confirmed and will be processed shortly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
