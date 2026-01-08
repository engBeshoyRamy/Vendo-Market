// src/hooks/useAuth.js
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { user, login, logout, register, isLoading, error } = useAuthStore();

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';
  const isVendor = user?.role === 'vendor';
  const isCustomer = user?.role === 'customer';

  return {
    user,
    isAuthenticated,
    isAdmin,
    isVendor,
    isCustomer,
    login,
    logout,
    register,
    isLoading,
    error,
  };
};