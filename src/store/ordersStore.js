import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useOrdersStore = create(
  persist(
    (set, get) => ({
      orders: [],
      
      // Add new order
      addOrder: (order) => set((state) => ({
        orders: [order, ...state.orders]
      })),
      
      // Get order by ID
      getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId);
      },
      
      // Get orders by user ID
      getOrdersByUser: (userId) => {
        return get().orders.filter(order => order.userId === userId);
      },
      
      // Get orders by vendor ID
      getOrdersByVendor: (vendorId) => {
        const orders = get().orders;
        return orders.filter(order => 
          order.items.some(item => item.vendorId === vendorId)
        );
      },
      
      // Update order status
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(order =>
          order.id === orderId ? { ...order, status, updatedAt: new Date().toISOString() } : order
        )
      })),
      
      // Cancel order
      cancelOrder: (orderId) => set((state) => ({
        orders: state.orders.map(order =>
          order.id === orderId 
            ? { ...order, status: 'cancelled', cancelledAt: new Date().toISOString() }
            : order
        )
      })),
      
      // Get order statistics
      getOrderStats: () => {
        const orders = get().orders;
        return {
          total: orders.length,
          pending: orders.filter(o => o.status === 'pending').length,
          processing: orders.filter(o => o.status === 'processing').length,
          shipped: orders.filter(o => o.status === 'shipped').length,
          delivered: orders.filter(o => o.status === 'delivered').length,
          cancelled: orders.filter(o => o.status === 'cancelled').length,
          totalRevenue: orders.reduce((sum, o) => sum + o.total, 0)
        };
      },
      
      // Clear all orders (for testing)
      clearOrders: () => set({ orders: [] })
    }),
    {
      name: 'orders-storage'
    }
  )
);

export default useOrdersStore;