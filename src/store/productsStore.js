import { create } from 'zustand';
import storageService from '../services/storageService';

const useProductsStore = create((set, get) => ({
  products: [],
  loading: false,

  // Load products
  fetchProducts: async () => {
    set({ loading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const products = storageService.get('products') || [];
    set({ products, loading: false });
  },

  // Add product (vendor)
  addProduct: async (productData, vendorId) => {
    const newProduct = {
      id: storageService.generateId('prod'),
      ...productData,
      vendorId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      rating: 0,
      reviews: 0,
    };

    const products = [...get().products, newProduct];
    storageService.set('products', products);
    set({ products });

    return newProduct;
  },

  // Update product
  updateProduct: async (id, updates) => {
    const products = get().products.map(p =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );

    storageService.set('products', products);
    set({ products });
  },

  // Delete product
  deleteProduct: async (id) => {
    const products = get().products.filter(p => p.id !== id);
    storageService.set('products', products);
    set({ products });
  },

  // Get vendor products
  getVendorProducts: (vendorId) => {
    return get().products.filter(p => p.vendorId === vendorId);
  },

  // Filter products
  getFilteredProducts: (filters) => {
    let filtered = get().products.filter(p => p.status === 'approved');

    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters.minPrice || filters.maxPrice) {
      filtered = filtered.filter(p => 
        p.price >= (filters.minPrice || 0) && 
        p.price <= (filters.maxPrice || Infinity)
      );
    }

    if (filters.rating) {
      filtered = filtered.filter(p => p.rating >= filters.rating);
    }

    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }

    return filtered;
  },
}));

export default useProductsStore;