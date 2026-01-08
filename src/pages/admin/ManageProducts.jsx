import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Search, Filter, Check, X, Eye, Edit, Trash2, Package } from 'lucide-react';

/**
 * ManageProducts Component (Admin)
 * Admin panel to approve/reject products from vendors
 */
const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, pending, approved, rejected
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock products - in real app, fetch from localStorage/store
  useEffect(() => {
    const mockProducts = [
      {
        id: 'prod_1',
        name: 'Premium Wireless Headphones',
        vendorName: 'Tech World',
        vendorId: 'vendor_1',
        price: 299.99,
        category: 'Electronics',
        stock: 50,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        status: 'pending',
        submittedAt: '2024-01-15',
        description: 'High-quality wireless headphones with noise cancellation'
      },
      {
        id: 'prod_2',
        name: 'Smart Watch Pro',
        vendorName: 'Gadget Store',
        vendorId: 'vendor_2',
        price: 449.99,
        category: 'Electronics',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        status: 'approved',
        submittedAt: '2024-01-14',
        approvedAt: '2024-01-15',
        description: 'Latest smartwatch with health tracking features'
      },
      {
        id: 'prod_3',
        name: 'Designer Handbag',
        vendorName: 'Fashion Hub',
        vendorId: 'vendor_3',
        price: 189.99,
        category: 'Fashion',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        status: 'pending',
        submittedAt: '2024-01-16',
        description: 'Luxury designer handbag made from premium leather'
      },
      {
        id: 'prod_4',
        name: 'Running Shoes',
        vendorName: 'Sports Zone',
        vendorId: 'vendor_4',
        price: 129.99,
        category: 'Sports',
        stock: 100,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        status: 'rejected',
        submittedAt: '2024-01-13',
        rejectedAt: '2024-01-14',
        rejectionReason: 'Insufficient product information',
        description: 'Professional running shoes for athletes'
      },
      {
        id: 'prod_5',
        name: 'Organic Coffee Beans',
        vendorName: 'Coffee Paradise',
        vendorId: 'vendor_5',
        price: 24.99,
        category: 'Food',
        stock: 200,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
        status: 'pending',
        submittedAt: '2024-01-17',
        description: '100% organic Arabica coffee beans'
      }
    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);

    // Load from localStorage if exists
    const stored = localStorage.getItem('adminProducts');
    if (stored) {
      const parsed = JSON.parse(stored);
      setProducts(parsed);
      setFilteredProducts(parsed);
    } else {
      localStorage.setItem('adminProducts', JSON.stringify(mockProducts));
    }
  }, []);

  // Filter products
  useEffect(() => {
    let filtered = products;

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    // Search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.vendorName.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search)
      );
    }

    setFilteredProducts(filtered);
  }, [products, statusFilter, searchTerm]);

  const updateProductStatus = (productId, newStatus, reason = null) => {
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        const updated = {
          ...p,
          status: newStatus,
        };

        if (newStatus === 'approved') {
          updated.approvedAt = new Date().toISOString().split('T')[0];
        } else if (newStatus === 'rejected') {
          updated.rejectedAt = new Date().toISOString().split('T')[0];
          updated.rejectionReason = reason;
        }

        return updated;
      }
      return p;
    });

    setProducts(updatedProducts);
    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
    setShowModal(false);
    setSelectedProduct(null);
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };

    const icons = {
      pending: '⏳',
      approved: '✓',
      rejected: '✗',
    };

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${styles[status]}`}>
        {icons[status]} {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const pendingCount = products.filter(p => p.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Products</h1>
        <p className="text-gray-600">Review and approve products from vendors</p>
      </motion.div>

      {/* Alert for pending products */}
      {pendingCount > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg"
        >
          <div className="flex items-center gap-3">
            <Package className="text-yellow-600" size={24} />
            <div>
              <p className="font-semibold text-gray-900">
                {pendingCount} product{pendingCount > 1 ? 's' : ''} pending approval
              </p>
              <p className="text-sm text-gray-600">Review and approve products to make them visible in the marketplace</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products, vendors, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {['all', 'pending', 'approved', 'rejected'].map((status) => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                  statusFilter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
                {status === 'pending' && pendingCount > 0 && (
                  <span className="ml-2 bg-yellow-500 text-white px-2 py-0.5 rounded-full text-xs">
                    {pendingCount}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            {/* Product Image */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <StatusBadge status={product.status} />
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
              <div className="mb-3">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                  {product.category}
                </p>
                <h3 className="font-bold text-lg text-gray-900 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">by {product.vendorName}</p>
              </div>

              <p className="text-gray-700 text-sm line-clamp-2 mb-3">
                {product.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-2xl font-bold text-primary-600">${product.price}</p>
                  <p className="text-xs text-gray-500">Stock: {product.stock}</p>
                </div>
                <p className="text-xs text-gray-500">
                  Submitted: {product.submittedAt}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {product.status === 'pending' && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateProductStatus(product.id, 'approved')}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Check size={18} />
                      Approve
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSelectedProduct(product);
                        setShowModal(true);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <X size={18} />
                      Reject
                    </motion.button>
                  </>
                )}

                {product.status === 'approved' && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Eye size={18} />
                    View Details
                  </motion.button>
                )}

                {product.status === 'rejected' && (
                  <div className="w-full">
                    <p className="text-sm text-red-600 mb-2">
                      <strong>Reason:</strong> {product.rejectionReason}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateProductStatus(product.id, 'pending')}
                      className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Move to Pending
                    </motion.button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Package size={64} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your filters</p>
        </motion.div>
      )}

      {/* Rejection Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 max-w-md w-full"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">Reject Product</h3>
            <p className="text-gray-600 mb-4">
              Please provide a reason for rejecting "{selectedProduct.name}"
            </p>
            <textarea
              placeholder="Enter rejection reason..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-4"
              rows="4"
              id="rejectionReason"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const reason = document.getElementById('rejectionReason').value;
                  if (reason.trim()) {
                    updateProductStatus(selectedProduct.id, 'rejected', reason);
                  }
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Confirm Rejection
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedProduct(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;