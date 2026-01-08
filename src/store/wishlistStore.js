/**
 * Wishlist Store
 * Location: /src/store/wishlistStore.js
 * 
 * REPLACE YOUR EXISTING wishlistStore.js WITH THIS
 */

import { create } from 'zustand';
import toast from 'react-hot-toast';

const WISHLIST_KEY = 'wishlist';

const useWishlistStore = create((set, get) => ({
  // State
  items: [],

  // Initialize from localStorage
  initialize: () => {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY);
      if (stored) {
        const items = JSON.parse(stored);
        set({ items });
        console.log('✅ Wishlist initialized:', items.length, 'items');
      }
    } catch (error) {
      console.error('Error initializing wishlist:', error);
    }
  },

  // Add item to wishlist
  addItem: (product) => {
    const { items } = get();
    
    // Check if already in wishlist
    const exists = items.find(item => item.id === product.id);
    
    if (exists) {
      toast.error('Already in your wishlist!');
      return;
    }

    const newItems = [...items, {
      ...product,
      addedAt: new Date().toISOString(),
    }];

    set({ items: newItems });
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(newItems));
    toast.success('Added to wishlist! ❤️');
  },

  // Remove item from wishlist
  removeItem: (productId) => {
    const { items } = get();
    const newItems = items.filter(item => item.id !== productId);
    
    set({ items: newItems });
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(newItems));
    toast.success('Removed from wishlist');
  },

  // Toggle item (add if not exists, remove if exists)
  toggleItem: (product) => {
    const { items, addItem, removeItem } = get();
    const exists = items.find(item => item.id === product.id);
    
    if (exists) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  },

  // Check if item is in wishlist
  isInWishlist: (productId) => {
    const { items } = get();
    return items.some(item => item.id === productId);
  },

  // Clear all wishlist
  clearWishlist: () => {
    set({ items: [] });
    localStorage.removeItem(WISHLIST_KEY);
    toast.success('Wishlist cleared');
  },

  // Get wishlist count
  getCount: () => {
    const { items } = get();
    return items.length;
  },
}));

export default useWishlistStore;