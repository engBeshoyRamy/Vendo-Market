import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

/**
 * CartItem Component
 * Individual cart item with quantity controls and remove functionality
 */
const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      onRemove(item.id);
    }, 300);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      handleRemove();
      return;
    }
    onUpdateQuantity(item.id, newQuantity);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: isRemoving ? 0 : 1, 
        x: isRemoving ? 100 : 0,
        scale: isRemoving ? 0.8 : 1
      }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      transition={{ 
        duration: 0.3,
        layout: { duration: 0.3 }
      }}
      className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
    >
      {/* Product Image */}
      <motion.div 
        className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        {item.discount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{item.discount}%
          </div>
        )}
      </motion.div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-1">
            {item.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {item.vendorName}
          </p>
          {item.selectedVariant && (
            <p className="text-xs text-gray-400 mt-1">
              {item.selectedVariant}
            </p>
          )}
        </div>

        {/* Price and Quantity Controls */}
        <div className="flex items-center justify-between mt-2">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Minus className="w-4 h-4 text-gray-600" />
            </motion.button>
            
            <motion.span 
              key={item.quantity}
              initial={{ scale: 1.2, color: '#3b82f6' }}
              animate={{ scale: 1, color: '#000000' }}
              className="w-8 text-center font-semibold"
            >
              {item.quantity}
            </motion.span>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </motion.button>
          </div>

          {/* Price */}
          <div className="text-right">
            {item.originalPrice && item.originalPrice > item.price && (
              <p className="text-xs text-gray-400 line-through">
                ${(item.originalPrice * item.quantity).toFixed(2)}
              </p>
            )}
            <motion.p 
              key={itemTotal}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-lg font-bold text-primary-600"
            >
              ${itemTotal.toFixed(2)}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleRemove}
        className="self-start p-2 text-gray-400 hover:text-red-500 transition-colors"
        title="Remove item"
      >
        <Trash2 className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
};

/**
 * CartItemSkeleton
 * Loading placeholder for cart items
 */
export const CartItemSkeleton = () => {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 animate-pulse">
      <div className="w-24 h-24 bg-gray-200 rounded-lg" />
      <div className="flex-1 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="flex justify-between items-center mt-4">
          <div className="h-8 bg-gray-200 rounded w-24" />
          <div className="h-6 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
};

/**
 * EmptyCart Component
 * Display when cart has no items
 */
export const EmptyCart = ({ onStartShopping }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <motion.div
        animate={{ 
          y: [0, -10, 0],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6"
      >
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      </motion.div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        Your cart is empty
      </h3>
      <p className="text-gray-500 mb-6 text-center max-w-md">
        Looks like you haven't added anything to your cart yet. Start shopping to find amazing deals!
      </p>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStartShopping}
        className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
      >
        Start Shopping
      </motion.button>
    </motion.div>
  );
};

export default CartItem;