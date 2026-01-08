// src/services/orderService.js
import { storage } from './storageService';

const delay = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));

export const orderService = {
  async create(orderData) {
    await delay();
    
    const orders = storage.get('marketplace_orders') || [];
    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      trackingNumber: `TRK${Date.now()}`,
    };
    
    orders.push(newOrder);
    storage.set('marketplace_orders', orders);
    
    // Update product sales count
    const products = storage.products.get() || [];
    orderData.items.forEach(item => {
      const productIndex = products.findIndex(p => p.id === item.id);
      if (productIndex !== -1) {
        products[productIndex].sales = (products[productIndex].sales || 0) + item.quantity;
        products[productIndex].stock -= item.quantity;
      }
    });
    storage.products.set(products);
    
    return newOrder;
  },

  async getAll(filters = {}) {
    await delay(400);
    
    let orders = storage.get('marketplace_orders') || [];
    
    if (filters.userId) {
      orders = orders.filter(o => o.userId === filters.userId);
    }
    
    if (filters.vendorId) {
      orders = orders.filter(o => 
        o.items.some(item => item.vendorId === filters.vendorId)
      );
    }
    
    if (filters.status) {
      orders = orders.filter(o => o.status === filters.status);
    }
    
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getById(id) {
    await delay(300);
    const orders = storage.get('marketplace_orders') || [];
    return orders.find(o => o.id === id);
  },

  async updateStatus(orderId, status) {
    await delay();
    
    const orders = storage.get('marketplace_orders') || [];
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index === -1) throw new Error('Order not found');
    
    orders[index] = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    
    storage.set('marketplace_orders', orders);
    return orders[index];
  },

  async getVendorStats(vendorId) {
    await delay(400);
    
    const orders = storage.get('marketplace_orders') || [];
    const vendorOrders = orders.filter(o => 
      o.items.some(item => item.vendorId === vendorId)
    );
    
    const totalRevenue = vendorOrders.reduce((sum, order) => {
      const vendorItems = order.items.filter(item => item.vendorId === vendorId);
      return sum + vendorItems.reduce((itemSum, item) => itemSum + (item.price * item.quantity), 0);
    }, 0);
    
    return {
      totalOrders: vendorOrders.length,
      totalRevenue,
      pendingOrders: vendorOrders.filter(o => o.status === 'pending').length,
      completedOrders: vendorOrders.filter(o => o.status === 'delivered').length,
    };
  },
};