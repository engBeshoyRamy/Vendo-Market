  import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Import stores
import useCartStore from './store/cartStore';
import useWishlistStore from './store/wishlistStore';

//  IMPORTANT: Import storageService
import storageService from './services/storageService';

// Import pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Categories from './pages/Categories';
import Deals from './pages/Deals';
import About from './pages/About';
import Wishlist from './pages/Wishlist';

// Vendor Pages
import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorProducts from './pages/vendor/VendorProducts';
import VendorOrders from './pages/vendor/VendorOrders';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageVendors from './pages/admin/ManageVendors';
import ManageProducts from './pages/admin/ManageProducts';

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import OrderHistory from './pages/customer/OrderHistory';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import DashboardLayout from './components/layout/DashboardLayout';

function App() {
  const initializeCart = useCartStore(state => state.initialize);
  const initializeWishlist = useWishlistStore(state => state.initialize);
  const cartItems = useCartStore(state => state.items);
  const isCartOpen = useCartStore(state => state.isOpen);
  const toggleCart = useCartStore(state => state.toggleCart);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const removeItem = useCartStore(state => state.removeItem);

  useEffect(() => {
    //  CRITICAL: Initialize all data (products, users, orders)
    // This loads 1,200 products into localStorage on first run
    storageService.initializeData();
    
    // Initialize cart and wishlist from localStorage
    initializeCart();
    initializeWishlist();
  }, [initializeCart, initializeWishlist]);

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#363636',
            },
          }}
        />
        
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Home />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/products" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Products />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/products/:id" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <ProductDetail />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Cart />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Checkout />
                <Footer />
              </>
            } 
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/categories" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Categories />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/deals" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Deals />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/about" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <About />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/wishlist" 
            element={
              <>
                <Header 
                  cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                  onCartClick={toggleCart}
                />
                <Wishlist />
                <Footer />
              </>
            } 
          />

          {/* Vendor Routes */}
          <Route 
            path="/vendor/dashboard" 
            element={
              <DashboardLayout role="vendor">
                <VendorDashboard />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/vendor/products" 
            element={
              <DashboardLayout role="vendor">
                <VendorProducts />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/vendor/orders" 
            element={
              <DashboardLayout role="vendor">
                <VendorOrders />
              </DashboardLayout>
            } 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <DashboardLayout role="admin">
                <AdminDashboard />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/admin/vendors" 
            element={
              <DashboardLayout role="admin">
                <ManageVendors />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/admin/products" 
            element={
              <DashboardLayout role="admin">
                <ManageProducts />
              </DashboardLayout>
            } 
          />

          {/* Customer Routes */}
          <Route 
            path="/customer/dashboard" 
            element={
              <DashboardLayout role="customer">
                <CustomerDashboard />
              </DashboardLayout>
            } 
          />
          <Route 
            path="/orders" 
            element={
              <DashboardLayout role="customer">
                <OrderHistory />
              </DashboardLayout>
            } 
          />
        </Routes>

        <CartDrawer 
          isOpen={isCartOpen}
          onClose={toggleCart}
          items={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;