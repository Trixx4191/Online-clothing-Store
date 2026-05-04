import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Shield } from 'lucide-react';
import useStore from '../store';

export default function Login() {
  const navigate = useNavigate();
  const { setUser, setToken } = useStore();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      // Demo credentials
      if (formData.email === 'admin@rifaslux.com' && formData.password === 'admin123') {
        const user = {
          id: '1',
          email: formData.email,
          firstName: 'Admin',
          lastName: 'User',
          phone: '+233 24 000 0000',
          role: 'admin' as const,
          addresses: [],
          createdAt: new Date().toISOString(),
        };
        setUser(user);
        setToken('demo-token-admin');
        navigate('/admin');
      } else if (formData.email && formData.password.length >= 6) {
        const user = {
          id: '2',
          email: formData.email,
          firstName: 'John',
          lastName: 'Doe',
          phone: '+233 24 000 0000',
          role: 'user' as const,
          addresses: [{
            id: '1',
            label: 'Home',
            street: '123 Fashion Street',
            city: 'Accra',
            region: 'Greater Accra',
            country: 'Ghana',
            postalCode: '00233',
            isDefault: true,
          }],
          createdAt: new Date().toISOString(),
        };
        setUser(user);
        setToken('demo-token-user');
        navigate('/');
      } else {
        setError('Invalid credentials. Try admin@rifaslux.com / admin123');
      }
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
          <h1 className="font-display text-3xl text-lux-light">Welcome Back</h1>
          <p className="text-lux-silver/60 mt-2">Sign in to access your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-lux-accent/10 border border-lux-accent/30 text-lux-accent px-4 py-3 text-sm"
            >
              {error}
            </motion.div>
          )}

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
            <label className="block text-lux-light text-sm mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-12 py-4 focus:border-lux-gold outline-none transition-colors"
                placeholder="Enter your password"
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

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-lux-gold" />
              <span className="text-lux-silver">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-lux-gold hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-lux-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                SIGN IN
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Security Note */}
        <div className="flex items-center justify-center gap-2 mt-6 text-lux-silver/50 text-xs">
          <Shield className="w-4 h-4" />
          <span>Secured with 256-bit encryption</span>
        </div>

        {/* Register Link */}
        <p className="text-center text-lux-silver mt-8">
          Don't have an account?{' '}
          <Link to="/register" className="text-lux-gold hover:underline">
            Create one
          </Link>
        </p>

        {/* Demo Credentials */}
        <div className="mt-8 p-4 bg-lux-charcoal border border-lux-gray text-center">
          <p className="text-lux-silver text-sm mb-2">Demo Credentials:</p>
          <p className="text-lux-gold text-xs font-mono">admin@rifaslux.com / admin123</p>
        </div>
      </motion.div>
    </div>
  );
}
