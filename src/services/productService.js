// src/services/productService.js
import { storage } from './storageService';

const delay = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));

export const productService = {
  async getAll(filters = {}) {
    await delay();
    
    let products = storage.products.get() || [];
    
    // Apply filters
    if (filters.category) {
      products = products.filter(p => p.category === filters.category);
    }
    
    if (filters.vendorId) {
      products = products.filter(p => p.vendorId === filters.vendorId);
    }
    
    if (filters.minPrice || filters.maxPrice) {
      products = products.filter(p => {
        const price = p.price;
        return (!filters.minPrice || price >= filters.minPrice) &&
               (!filters.maxPrice || price <= filters.maxPrice);
      });
    }
    
    if (filters.search) {
      const search = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    
    return products;
  },

  async getById(id) {
    await delay(400);
    const products = storage.products.get() || [];
    return products.find(p => p.id === id);
  },

  async create(productData, vendorId) {
    await delay();
    
    const products = storage.products.get() || [];
    const newProduct = {
      id: Date.now().toString(),
      ...productData,
      vendorId,
      createdAt: new Date().toISOString(),
      status: 'pending', // Requires admin approval
      rating: 0,
      reviews: [],
      sales: 0,
    };
    
    products.push(newProduct);
    storage.products.set(products);
    
    return newProduct;
  },

  async update(id, updates) {
    await delay();
    
    const products = storage.products.get() || [];
    const index = products.findIndex(p => p.id === id);
    
    if (index === -1) throw new Error('Product not found');
    
    products[index] = { ...products[index], ...updates, updatedAt: new Date().toISOString() };
    storage.products.set(products);
    
    return products[index];
  },

  async delete(id) {
    await delay();
    
    const products = storage.products.get() || [];
    const filtered = products.filter(p => p.id !== id);
    storage.products.set(filtered);
    
    return true;
  },
};