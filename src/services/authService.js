// src/services/authService.js
import { storage } from './storageService';

// Simulate API delay
const delay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  async login(email, password) {
    await delay();
    
    const users = storage.users.get() || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    storage.set('current_user', userWithoutPassword);
    
    return userWithoutPassword;
  },

  async register(userData) {
    await delay();
    
    const users = storage.users.get() || [];
    
    if (users.find(u => u.email === userData.email)) {
      throw new Error('Email already exists');
    }
    
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: userData.role || 'customer',
      createdAt: new Date().toISOString(),
      status: userData.role === 'vendor' ? 'pending' : 'active',
    };
    
    users.push(newUser);
    storage.users.set(users);
    
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  logout() {
    localStorage.removeItem('current_user');
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('current_user'));
  },

  hasPermission(permission) {
    const user = this.getCurrentUser();
    if (!user) return false;
    
    const permissions = {
      admin: ['all'],
      vendor: ['manage_products', 'view_orders', 'view_analytics'],
      customer: ['place_orders', 'write_reviews'],
    };
    
    return permissions[user.role]?.includes(permission) || 
           permissions[user.role]?.includes('all');
  }
};