/**
 * CategoryList Component
 * Location: /src/components/products/CategoryList.jsx
 * 
 * Displays all categories with product counts
 */

import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import { Package } from 'lucide-react';

const CategoryList = () => {
  const { categories, loading } = useCategories();
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category.id}`);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {[...Array(10)].map((_, index) => (
          <CategoryCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {categories.map((category, index) => (
        <CategoryCard
          key={category.id}
          category={category}
          onClick={() => handleCategoryClick(category)}
          index={index}
        />
      ))}
    </div>
  );
};

const CategoryCard = ({ category, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
          style={{ backgroundColor: `${category.color}20` }}
        />
        
        {/* Icon */}
        <div className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl shadow-lg">
          {category.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
          {category.name}
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Package size={14} />
          <span>{category.productCount} products</span>
        </div>
      </div>
    </motion.div>
  );
};

const CategoryCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="h-32 bg-gray-200" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  );
};

export default CategoryList;