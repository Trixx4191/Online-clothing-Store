import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  MessageSquare,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Box,
  AlertCircle
} from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import useStore from '../../store';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Package, label: 'Products', path: '/admin/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: Users, label: 'Customers', path: '/admin/customers' },
  { icon: MessageSquare, label: 'Messages', path: '/admin/messages' },
];

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, products, orders } = useStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  // Calculate stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const lowStock = products.filter(p => p.stockCount <= 5 && p.stockCount > 0).length;
  const outOfStock = products.filter(p => p.stockCount === 0).length;

  const stats = [
    { label: 'Total Revenue', value: `GH₵ ${totalRevenue.toLocaleString()}`, icon: DollarSign, trend: '+12%', up: true },
    { label: 'Total Orders', value: totalOrders.toString(), icon: ShoppingCart, trend: '+8%', up: true },
    { label: 'Products', value: totalProducts.toString(), icon: Box, trend: '+3%', up: true },
    { label: 'Low Stock', value: lowStock.toString(), icon: AlertCircle, trend: 'Attention', up: false, warning: true },
  ];

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-lux-black flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-lux-charcoal border-r border-lux-gray transition-all duration-300 fixed h-full z-40`}
      >
        <div className="p-6">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-lux-gold flex items-center justify-center flex-shrink-0">
              <span className="font-display text-xl font-bold text-lux-black">R</span>
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="font-display text-lg font-bold text-lux-light">Rifa's Lux</h1>
                <p className="text-lux-gold text-xs">Admin Panel</p>
              </div>
            )}
          </Link>
        </div>

        <nav className="px-4 py-4 space-y-2">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-lux-gold text-lux-black'
                    : 'text-lux-silver hover:bg-lux-gray hover:text-lux-light'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {isSidebarOpen && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-lux-gray">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className={`flex items-center gap-3 px-4 py-3 text-lux-silver hover:text-lux-accent transition-colors w-full ${
              !isSidebarOpen && 'justify-center'
            }`}
          >
            <Box className="w-5 h-5 rotate-180" />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Bar */}
        <header className="bg-lux-charcoal border-b border-lux-gray px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-lux-gray rounded-lg text-lux-silver"
          >
            <Box className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <span className="text-lux-silver">Welcome, {user.firstName}</span>
            <div className="w-10 h-10 bg-lux-gold rounded-full flex items-center justify-center">
              <span className="text-lux-black font-bold">{user.firstName[0]}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {location.pathname === '/admin' ? (
            <div>
              <h1 className="font-display text-3xl text-lux-light mb-8">Dashboard Overview</h1>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-lux-charcoal border border-lux-gray p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-lux-silver text-sm">{stat.label}</p>
                        <p className="text-2xl font-display text-lux-light mt-2">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.warning ? 'bg-lux-accent/20' : 'bg-lux-gold/20'}`}>
                        <stat.icon className={`w-6 h-6 ${stat.warning ? 'text-lux-accent' : 'text-lux-gold'}`} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-4">
                      {stat.up ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-lux-accent" />
                      )}
                      <span className={`text-sm ${stat.up ? 'text-green-500' : 'text-lux-accent'}`}>
                        {stat.trend}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="bg-lux-charcoal border border-lux-gray">
                <div className="p-6 border-b border-lux-gray">
                  <h2 className="font-display text-xl text-lux-light">Recent Orders</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-lux-black">
                      <tr>
                        <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Order ID</th>
                        <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Customer</th>
                        <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Amount</th>
                        <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Status</th>
                        <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-t border-lux-gray hover:bg-lux-black/50">
                          <td className="px-6 py-4 text-lux-light font-mono text-sm">{order.id}</td>
                          <td className="px-6 py-4 text-lux-light">{order.userId}</td>
                          <td className="px-6 py-4 text-lux-gold">GH₵ {order.total.toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                              order.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
                              order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                              'bg-lux-gold/20 text-lux-gold'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-lux-silver text-sm">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                      {orders.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center text-lux-silver">
                            No orders yet
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Low Stock Alert */}
              {outOfStock > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 bg-lux-accent/10 border border-lux-accent/30 p-6 flex items-center gap-4"
                >
                  <AlertCircle className="w-8 h-8 text-lux-accent" />
                  <div>
                    <h3 className="text-lux-accent font-medium">Stock Alert</h3>
                    <p className="text-lux-silver text-sm">
                      {outOfStock} products are currently out of stock.{' '}
                      <Link to="/admin/products" className="text-lux-gold hover:underline">
                        View products
                      </Link>
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}
