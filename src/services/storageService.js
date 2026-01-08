/**
 * Enhanced Storage Service
 * Location: /src/services/storageService.js
 * 
 * IMPORTANT: Replace your existing storageService.js with this enhanced version
 * or merge the new methods into your existing file
 */

import { allProducts } from '../components/products';

class StorageService {
  constructor() {
    this.PRODUCTS_KEY = 'products';
    this.USERS_KEY = 'users';
    this.ORDERS_KEY = 'orders';
  }

  // ==================== CORE STORAGE METHODS ====================
  
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  }

  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }

  has(key) {
    return localStorage.getItem(key) !== null;
  }

  generateId(prefix = 'id') {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 9);
    return `${prefix}_${timestamp}_${random}`;
  }

  // ==================== INITIALIZATION ====================
  
  async initializeData() {
    // Initialize products from generated data
    if (!this.has(this.PRODUCTS_KEY)) {
      this.set(this.PRODUCTS_KEY, allProducts);
      console.log(`✅ Initialized ${allProducts.length} products from seed data`);
    }

    // Initialize users if not exists
    if (!this.has(this.USERS_KEY)) {
      const users = [
        {
          id: 'user_admin',
          name: 'Admin User',
          email: 'admin@marketplace.com',
          password: 'admin123',
          role: 'admin',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'vendor_1',
          name: 'John Vendor',
          email: 'vendor@marketplace.com',
          password: 'vendor123',
          role: 'vendor',
          storeName: 'Tech World',
          status: 'approved',
          createdAt: new Date().toISOString(),
        },
        {
          id: 'vendor_2',
          name: 'Sarah Tech',
          email: 'vendor2@marketplace.com',
          password: 'vendor123',
          role: 'vendor',
          storeName: 'Gadget Store',
          status: 'approved',
          createdAt: new Date().toISOString(),
        },
      ];
      this.set(this.USERS_KEY, users);
      console.log('✅ Initialized users');
    }

    // Initialize orders if not exists
    if (!this.has(this.ORDERS_KEY)) {
      this.set(this.ORDERS_KEY, []);
      console.log('✅ Initialized orders');
    }

    return true;
  }

  // ==================== PRODUCT OPERATIONS ====================

  /**
   * Get all products (use with caution - returns all 1000+ products)
   */
  getAllProducts() {
    return this.get(this.PRODUCTS_KEY) || [];
  }

  /**
   * Get products with pagination
   */
  getProductsPaginated(page = 1, pageSize = 20, filters = {}) {
    let products = this.getAllProducts();
    
    // Apply filters
    products = this.applyFilters(products, filters);
    
    // Calculate pagination
    const totalProducts = products.length;
    const totalPages = Math.ceil(totalProducts / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    return {
      products: products.slice(startIndex, endIndex),
      pagination: {
        currentPage: page,
        pageSize: pageSize,
        totalProducts: totalProducts,
        totalPages: totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      }
    };
  }

  /**
   * Apply filters to products
   */
  applyFilters(products, filters = {}) {
    let filtered = [...products];

    // Filter by category
    if (filters.categoryId) {
      filtered = filtered.filter(p => p.categoryId === filters.categoryId);
    }

    // Filter by vendor
    if (filters.vendorId) {
      filtered = filtered.filter(p => p.vendorId === filters.vendorId);
    }

    // Filter by status
    if (filters.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }

    // Filter by price range
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }

    // Filter by rating
    if (filters.minRating) {
      filtered = filtered.filter(p => parseFloat(p.rating) >= filters.minRating);
    }

    // Search by name or description
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description?.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
      );
    }

    // Filter by "isNew"
    if (filters.isNew) {
      filtered = filtered.filter(p => p.isNew === true);
    }

    // Filter by discount
    if (filters.hasDiscount) {
      filtered = filtered.filter(p => p.discount && p.discount > 0);
    }

    // Sort products
    if (filters.sortBy) {
      filtered = this.sortProducts(filtered, filters.sortBy, filters.sortOrder);
    }

    return filtered;
  }

  /**
   * Sort products
   */
  sortProducts(products, sortBy, order = 'asc') {
    const sorted = [...products];
    
    sorted.sort((a, b) => {
      let aVal, bVal;
      
      switch(sortBy) {
        case 'price':
          aVal = a.price;
          bVal = b.price;
          break;
        case 'rating':
          aVal = parseFloat(a.rating);
          bVal = parseFloat(b.rating);
          break;
        case 'name':
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        case 'date':
          aVal = new Date(a.createdAt);
          bVal = new Date(b.createdAt);
          break;
        case 'popularity':
          aVal = a.reviews;
          bVal = b.reviews;
          break;
        default:
          return 0;
      }
      
      if (order === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
    
    return sorted;
  }

  /**
   * Get products by category (optimized)
   */
  getProductsByCategory(categoryId, page = 1, pageSize = 20) {
    return this.getProductsPaginated(page, pageSize, { categoryId, status: 'approved' });
  }

  /**
   * Get product by ID
   */
  getProductById(productId) {
    const products = this.getAllProducts();
    return products.find(p => p.id === productId);
  }

  /**
   * Get products by vendor
   */
  getVendorProducts(vendorId, page = 1, pageSize = 20) {
    return this.getProductsPaginated(page, pageSize, { vendorId });
  }

  /**
   * Search products
   */
  searchProducts(query, page = 1, pageSize = 20) {
    return this.getProductsPaginated(page, pageSize, { search: query, status: 'approved' });
  }

  /**
   * Get featured/new products
   */
  getFeaturedProducts(limit = 10) {
    const products = this.getAllProducts();
    return products
      .filter(p => p.status === 'approved' && p.isNew)
      .slice(0, limit);
  }

  /**
   * Get products on sale
   */
  getDealsProducts(page = 1, pageSize = 20) {
    return this.getProductsPaginated(page, pageSize, { 
      hasDiscount: true, 
      status: 'approved',
      sortBy: 'discount',
      sortOrder: 'desc'
    });
  }

  // ==================== PRODUCT MUTATIONS ====================

  addProduct(product) {
    const products = this.getAllProducts();
    const newProduct = {
      id: this.generateId('prod'),
      ...product,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    products.push(newProduct);
    this.set(this.PRODUCTS_KEY, products);
    return newProduct;
  }

  updateProduct(productId, updates) {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === productId);
    
    if (index === -1) return null;
    
    products[index] = { 
      ...products[index], 
      ...updates, 
      updatedAt: new Date().toISOString() 
    };
    this.set(this.PRODUCTS_KEY, products);
    return products[index];
  }

  deleteProduct(productId) {
    const products = this.getAllProducts();
    const filtered = products.filter(p => p.id !== productId);
    this.set(this.PRODUCTS_KEY, filtered);
    return true;
  }

  // ==================== STATISTICS ====================

  getStats() {
    const products = this.getAllProducts();
    const users = this.get(this.USERS_KEY) || [];
    const orders = this.get(this.ORDERS_KEY) || [];

    return {
      totalProducts: products.length,
      approvedProducts: products.filter(p => p.status === 'approved').length,
      pendingProducts: products.filter(p => p.status === 'pending').length,
      totalVendors: users.filter(u => u.role === 'vendor').length,
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalOrders: orders.length,
      categories: this.getCategories(),
    };
  }

  getCategories() {
    const products = this.getAllProducts();
    const categoryMap = {};
    
    products.forEach(p => {
      if (!categoryMap[p.category]) {
        categoryMap[p.category] = {
          name: p.category,
          id: p.categoryId,
          count: 0
        };
      }
      categoryMap[p.category].count++;
    });
    
    return Object.values(categoryMap);
  }

  // ==================== BULK OPERATIONS ====================

  resetProducts() {
    this.set(this.PRODUCTS_KEY, allProducts);
    return {
      success: true,
      total: allProducts.length,
    };
  }
}

// Create and export singleton instance
const storageService = new StorageService();
export default storageService;