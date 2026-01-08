import { create } from 'zustand';

/**
 * Cart Store using Zustand
 * Manages shopping cart state
 */
const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  // Initialize cart from localStorage
  initialize: () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart);
        set({ items });
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
  },

  // Add item to cart
  addItem: (product) => {
    const items = get().items;
    const existingItem = items.find(item => item.id === product.id);

    let newItems;
    if (existingItem) {
      newItems = items.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newItems = [...items, { ...product, quantity: 1 }];
    }

    localStorage.setItem('cart', JSON.stringify(newItems));
    set({ items: newItems });
  },

  // Update item quantity
  updateQuantity: (productId, quantity) => {
    const items = get().items;
    
    if (quantity < 1) {
      // Remove item if quantity is 0
      get().removeItem(productId);
      return;
    }

    const newItems = items.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );

    localStorage.setItem('cart', JSON.stringify(newItems));
    set({ items: newItems });
  },

  // Remove item from cart
  removeItem: (productId) => {
    const items = get().items;
    const newItems = items.filter(item => item.id !== productId);
    
    localStorage.setItem('cart', JSON.stringify(newItems));
    set({ items: newItems });
  },

  // Clear entire cart
  clearCart: () => {
    localStorage.removeItem('cart');
    set({ items: [] });
  },

  // Toggle cart drawer
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  // Get total price
  getTotal: () => {
    const items = get().items;
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  // Get total item count
  getItemCount: () => {
    const items = get().items;
    return items.reduce((count, item) => count + item.quantity, 0);
  },

  // Check if product is in cart
  isInCart: (productId) => {
    const items = get().items;
    return items.some(item => item.id === productId);
  },

  // Get quantity of specific product
  getProductQuantity: (productId) => {
    const items = get().items;
    const item = items.find(item => item.id === productId);
    return item ? item.quantity : 0;
  },
}));

export default useCartStore;