import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  User, 
  Heart, 
  LogOut,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import useStore from '../store';

const categories = [
  { name: 'Streetwear', slug: 'streetwear', subcategories: ['T-Shirts', 'Hoodies', 'Jackets'] },
  { name: 'Women', slug: 'women', subcategories: ['Dresses', 'Tops', 'Bottoms'] },
  { name: 'Intimates', slug: 'intimates', subcategories: ['Panties', 'Boxers', 'Lingerie'] },
  { name: 'Fragrance', slug: 'fragrance', subcategories: ['Perfumes', 'Colognes'] },
  { name: 'Thrift', slug: 'thrift', subcategories: ['Vintage', 'Pre-loved'] },
  { name: 'Official', slug: 'official', subcategories: ['Suits', 'Shirts', 'Trousers'] },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, getCartCount, setIsCartOpen, setSearchQuery } = useStore();
  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setActiveCategory(null);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const query = form.search.value;
    setSearchQuery(query);
    navigate('/shop');
    setIsSearchOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-min-gray-400'
            : 'bg-transparent'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-min-gray-800 text-min-gray-200 py-1.5 overflow-hidden">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 whitespace-nowrap font-mono text-xs"
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                FREE DELIVERY ON ORDERS OVER GH₵ 500
                <span className="mx-4">|</span>
                NEW COLLECTION DROP EVERY FRIDAY
              </span>
            ))}
          </motion.div>
        </div>

        {/* Main Navigation */}
        <nav className="px-4 sm:px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-min-black hover:text-min-gray-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-min-gray-600 flex items-center justify-center">
                <span className="font-mono text-xl font-bold text-white">R</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-mono text-xl font-bold text-min-black group-hover:text-min-gray-600 transition-colors">
                  Rifa
                </h1>
                <p className="text-[10px] text-min-gray-400 font-mono tracking-widest">EST. 2024</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {categories.map((category) => (
                <div
                  key={category.slug}
                  className="relative group"
                  onMouseEnter={() => setActiveCategory(category.slug)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <Link
                    to={`/shop?category=${category.slug}`}
                    className="text-sm font-medium text-min-black hover:text-min-gray-600 transition-colors flex items-center gap-1"
                  >
                    {category.name}
                    <ChevronDown className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {activeCategory === category.slug && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-white border border-min-gray-400 py-2 shadow-2xl"
                      >
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub}
                            to={`/shop?category=${category.slug}&subcategory=${sub.toLowerCase()}`}
                            className="block px-4 py-2 text-sm text-min-gray-600 hover:text-min-gray-800 hover:bg-min-gray-100 transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-min-black hover:text-min-gray-600 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="hidden sm:block p-2 text-min-black hover:text-min-gray-600 transition-colors"
              >
                <Heart className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-min-black hover:text-min-gray-600 transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-min-gray-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => isAuthenticated ? setIsProfileOpen(!isProfileOpen) : navigate('/login')}
                  className="p-2 text-min-black hover:text-min-gray-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                </button>

                {/* Profile Dropdown */}
                <AnimatePresence>
                  {isProfileOpen && isAuthenticated && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-56 bg-white border border-min-gray-400 py-2 shadow-2xl"
                    >
                      <div className="px-4 py-3 border-b border-lux-gray">
                        <p className="text-min-black font-medium">{user?.firstName} {user?.lastName}</p>
                        <p className="text-min-gray-600/60 text-xs">{user?.email}</p>
                      </div>
                      <Link to="/profile" className="block px-4 py-2 text-sm text-min-gray-600 hover:text-min-black hover:bg-min-gray-100 transition-colors">
                        My Profile
                      </Link>
                      <Link to="/orders" className="block px-4 py-2 text-sm text-min-gray-600 hover:text-min-black hover:bg-min-gray-100 transition-colors">
                        My Orders
                      </Link>
                      {user?.role === 'admin' && (
                        <Link to="/admin" className="block px-4 py-2 text-sm text-min-gray-600 hover:bg-min-gray-100 transition-colors">
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-min-gray-600 hover:bg-min-gray-100 transition-colors flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </nav>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-min-gray-400 bg-white"
            >
              <form onSubmit={handleSearch} className="px-4 sm:px-6 lg:px-12 py-4">
                <div className="relative max-w-2xl mx-auto">
                  <input
                    type="text"
                    name="search"
                    placeholder="Search products..."
                    className="w-full bg-white border border-min-gray-400 text-min-black px-4 py-3 pl-12 focus:border-min-gray-600 outline-none transition-colors"
                    autoFocus
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-min-gray-600" />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-min-gray-600 hover:text-min-black"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
          >
            <div className="pt-24 px-6 pb-6 h-full overflow-y-auto">
              <div className="space-y-6">
                {categories.map((category, idx) => (
                  <motion.div
                    key={category.slug}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link
                      to={`/shop?category=${category.slug}`}
                      className="text-2xl font-mono text-min-black hover:text-min-gray-600 transition-colors"
                    >
                      {category.name}
                    </Link>
                    <div className="mt-2 ml-4 space-y-2">
                      {category.subcategories.map((sub) => (
                      <Link
                          key={sub}
                          to={`/shop?category=${category.slug}&subcategory=${sub.toLowerCase()}`}
                          className="block text-sm text-min-gray-600 hover:text-min-black transition-colors"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-min-gray-400 space-y-4">
                {isAuthenticated ? (
                  <>
                    <Link to="/profile" className="block text-min-black hover:text-min-gray-600">My Profile</Link>
                    <Link to="/orders" className="block text-min-black hover:text-min-gray-600">My Orders</Link>
                    <Link to="/wishlist" className="block text-min-black hover:text-min-gray-600">Wishlist</Link>
                    {user?.role === 'admin' && (
                    <Link to="/admin" className="block text-min-gray-600">Admin Dashboard</Link>
                  )}
                    <button onClick={handleLogout} className="text-min-gray-600">Logout</button>
                  </>
                ) : (
                  <>
                  <Link to="/login" className="block text-min-black hover:text-min-gray-600">Sign In</Link>
                    <Link to="/register" className="block text-min-gray-600">Create Account</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
