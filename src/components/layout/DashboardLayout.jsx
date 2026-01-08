import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  Store,
  CheckCircle,
  User
} from 'lucide-react';

/**
 * DashboardLayout Component
 * Sidebar layout for admin, vendor, and customer dashboards
 */
const DashboardLayout = ({ children, role = 'customer', user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation items based on role
  const navigationItems = {
    admin: [
      { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Manage Vendors', path: '/admin/vendors', icon: Users },
      { label: 'Manage Products', path: '/admin/products', icon: Package },
      { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
      { label: 'Settings', path: '/admin/settings', icon: Settings },
    ],
    vendor: [
      { label: 'Dashboard', path: '/vendor/dashboard', icon: LayoutDashboard },
      { label: 'My Products', path: '/vendor/products', icon: Package },
      { label: 'Orders', path: '/vendor/orders', icon: ShoppingBag },
      { label: 'Analytics', path: '/vendor/analytics', icon: BarChart3 },
      { label: 'My Store', path: '/vendor/store', icon: Store },
      { label: 'Settings', path: '/vendor/settings', icon: Settings },
    ],
    customer: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { label: 'My Orders', path: '/orders', icon: ShoppingBag },
      { label: 'Wishlist', path: '/wishlist', icon: Package },
      { label: 'Profile', path: '/profile', icon: User },
      { label: 'Settings', path: '/settings', icon: Settings },
    ]
  };

  const navItems = navigationItems[role] || navigationItems.customer;

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // Sidebar Component
  const Sidebar = ({ isMobile = false }) => (
    <motion.aside
      initial={{ x: isMobile ? -300 : 0 }}
      animate={{ 
        x: isMobile ? (isMobileSidebarOpen ? 0 : -300) : (isSidebarOpen ? 0 : -280),
        width: isSidebarOpen ? 280 : 80 
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={`${
        isMobile ? 'fixed lg:hidden' : 'hidden lg:block'
      } top-0 left-0 h-screen bg-white border-r border-gray-200 shadow-lg z-40 overflow-hidden`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <motion.div
              animate={{ opacity: isSidebarOpen ? 1 : 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <Store className="text-white" size={20} />
              </div>
              {isSidebarOpen && (
                <div>
                  <h2 className="font-bold text-gray-900 capitalize">{role} Panel</h2>
                  <p className="text-xs text-gray-500">Welcome back!</p>
                </div>
              )}
            </motion.div>
            
            {isMobile && (
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <motion.div
            className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
              {user?.name?.charAt(0) || 'U'}
            </div>
            {isSidebarOpen && (
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900 truncate text-sm">
                  {user?.name || 'User Name'}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={item.path}
                onClick={() => isMobile && setIsMobileSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                  isActive(item.path)
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon 
                  size={20} 
                  className={isActive(item.path) ? 'text-white' : 'text-gray-500 group-hover:text-primary-600'}
                />
                {isSidebarOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
                {isSidebarOpen && isActive(item.path) && (
                  <ChevronRight size={16} className="ml-auto" />
                )}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </motion.button>
        </div>
      </div>
    </motion.aside>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar */}
      <Sidebar isMobile />

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu size={24} />
              </motion.button>

              {/* Desktop Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="hidden lg:block p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu size={24} />
              </motion.button>

              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {navItems.find(item => isActive(item.path))?.label || 'Dashboard'}
                </h1>
                <p className="text-sm text-gray-500">
                  Manage your {role} account
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </motion.button>

              {/* Back to Store */}
              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Store size={18} />
                  View Store
                </motion.button>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6"
          >
            {children}
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-4 px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © 2024 MarketPlace. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <Link to="/help" className="hover:text-primary-600">Help</Link>
              <Link to="/privacy" className="hover:text-primary-600">Privacy</Link>
              <Link to="/terms" className="hover:text-primary-600">Terms</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;