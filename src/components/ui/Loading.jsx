/**
 * Modern Loading Components
 * Location: /src/components/ui/Loading.jsx
 */

import { motion } from 'framer-motion';
import { Loader2, Package } from 'lucide-react';

// Full Page Loader
export const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl flex items-center justify-center"
        >
          <Package className="text-white" size={32} />
        </motion.div>
        <p className="text-gray-600 font-medium">Loading...</p>
      </motion.div>
    </div>
  );
};

// Spinner Loader
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <Loader2
      className={`animate-spin text-primary-600 ${sizes[size]} ${className}`}
    />
  );
};

// Product Card Skeleton
export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden animate-pulse border border-gray-100">
      <div className="aspect-square bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-gray-200 rounded-full w-1/3" />
        <div className="h-5 bg-gray-200 rounded-full w-3/4" />
        <div className="h-4 bg-gray-200 rounded-full w-1/2" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-6 bg-gray-200 rounded-full w-1/4" />
          <div className="h-10 w-10 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

// Category Card Skeleton
export const CategoryCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-soft overflow-hidden animate-pulse">
      <div className="h-32 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-200 rounded-full w-3/4" />
        <div className="h-3 bg-gray-200 rounded-full w-1/2" />
      </div>
    </div>
  );
};

// Button Loading State
export const ButtonLoader = () => {
  return (
    <div className="flex items-center gap-2">
      <Loader2 className="animate-spin" size={18} />
      <span>Loading...</span>
    </div>
  );
};

// Content Skeleton
export const ContentSkeleton = ({ lines = 3 }) => {
  return (
    <div className="space-y-3 animate-pulse">
      {[...Array(lines)].map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gray-200 rounded-full"
          style={{ width: `${Math.random() * 30 + 70}%` }}
        />
      ))}
    </div>
  );
};

// Pulsing Dot Loader
export const DotLoader = () => {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="w-2 h-2 bg-primary-600 rounded-full"
        />
      ))}
    </div>
  );
};

export default {
  PageLoader,
  Spinner,
  ProductCardSkeleton,
  CategoryCardSkeleton,
  ButtonLoader,
  ContentSkeleton,
  DotLoader,
};