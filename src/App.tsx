import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Cart from './components/Cart';
import useStore from './store';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';

// Protected Route Component
function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { isAuthenticated, user } = useStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  const { user } = useStore();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-min-gray-100">
      <AnimatePresence mode="wait">
        <Routes>
          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<div className="text-min-black">Orders Management (Coming Soon)</div>} />
            <Route path="customers" element={<div className="text-min-black">Customers Management (Coming Soon)</div>} />
            <Route path="messages" element={<div className="text-min-black">Messages (Coming Soon)</div>} />
          </Route>

          {/* Public Routes */}
          <Route
            path="*"
            element={
              <>
                {!isAdmin && <Navigation />}
                {!isAdmin && <Cart />}
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/wishlist" element={<div className="pt-32 text-center text-min-black">Wishlist Page (Coming Soon)</div>} />
                  <Route path="/profile" element={<ProtectedRoute><div className="pt-32 text-center text-min-black">Profile Page (Coming Soon)</div></ProtectedRoute>} />
                  <Route path="/orders" element={<ProtectedRoute><div className="pt-32 text-center text-min-black">My Orders (Coming Soon)</div></ProtectedRoute>} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
