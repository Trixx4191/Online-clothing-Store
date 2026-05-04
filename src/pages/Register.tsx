import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, User, Phone, ArrowRight, Shield } from 'lucide-react';
import useStore from '../store';

export default function Register() {
  const navigate = useNavigate();
  const { setUser, setToken } = useStore();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      const user = {
        id: Date.now().toString(),
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        role: 'user' as const,
        addresses: [],
        createdAt: new Date().toISOString(),
      };
      setUser(user);
      setToken('demo-token-new-user');
      navigate('/');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-lux-black flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-lux-gold flex items-center justify-center mx-auto mb-4">
            <span className="font-display text-3xl font-bold text-lux-black">R</span>
          </div>
          <h1 className="font-display text-3xl text-lux-light">Create Account</h1>
          <p className="text-lux-silver/60 mt-2">Join the Rifa's Lux family</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-lux-accent/10 border border-lux-accent/30 text-lux-accent px-4 py-3 text-sm"
            >
              {error}
            </motion.div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-lux-light text-sm mb-2">First Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-4 py-4 focus:border-lux-gold outline-none transition-colors"
                  placeholder="John"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-lux-light text-sm mb-2">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full bg-lux-charcoal border border-lux-gray text-lux-light px-4 py-4 focus:border-lux-gold outline-none transition-colors"
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-lux-light text-sm mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-4 py-4 focus:border-lux-gold outline-none transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-lux-light text-sm mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-4 py-4 focus:border-lux-gold outline-none transition-colors"
                placeholder="+233 24 000 0000"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-lux-light text-sm mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-12 py-4 focus:border-lux-gold outline-none transition-colors"
                placeholder="Create a password"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-lux-silver hover:text-lux-light"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-lux-light text-sm mb-2">Confirm Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full bg-lux-charcoal border border-lux-gray text-lux-light px-4 py-4 focus:border-lux-gold outline-none transition-colors"
              placeholder="Confirm your password"
              required
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 mt-1 accent-lux-gold" required />
            <span className="text-lux-silver text-sm">
              I agree to the{' '}
              <Link to="/terms" className="text-lux-gold hover:underline">Terms of Service</Link>
              {' '}and{' '}
              <Link to="/privacy" className="text-lux-gold hover:underline">Privacy Policy</Link>
            </span>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-lux-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                CREATE ACCOUNT
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Security Note */}
        <div className="flex items-center justify-center gap-2 mt-6 text-lux-silver/50 text-xs">
          <Shield className="w-4 h-4" />
          <span>Your information is secure and encrypted</span>
        </div>

        {/* Login Link */}
        <p className="text-center text-lux-silver mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-lux-gold hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
