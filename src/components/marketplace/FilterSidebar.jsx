import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';

const FilterSidebar = ({ filters, onFilterChange }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    rating: true,
  });

  const categories = [
    { id: 'electronics', label: 'Electronics', count: 234 },
    { id: 'fashion', label: 'Fashion', count: 456 },
    { id: 'home', label: 'Home & Garden', count: 189 },
    { id: 'sports', label: 'Sports', count: 167 },
    { id: 'books', label: 'Books', count: 892 },
  ];

  const priceRanges = [
    { id: 'under-50', label: 'Under $50', min: 0, max: 50 },
    { id: '50-100', label: '$50 - $100', min: 50, max: 100 },
    { id: '100-200', label: '$100 - $200', min: 100, max: 200 },
    { id: 'over-200', label: 'Over $200', min: 200, max: Infinity },
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const FilterSection = ({ title, section, children }) => (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => toggleSection(section)}
        className="flex items-center justify-between w-full mb-3"
      >
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {expandedSections[section] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      <motion.div
        initial={false}
        animate={{
          height: expandedSections[section] ? 'auto' : 0,
          opacity: expandedSections[section] ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        {children}
      </motion.div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-xl shadow-lg p-6 sticky top-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button
          onClick={() => onFilterChange({})}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <FilterSection title="Category" section="category">
        <div className="space-y-2">
          {categories.map((category) => (
            <motion.label
              key={category.id}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={filters.category === category.id}
                  onChange={(e) => 
                    onFilterChange({
                      ...filters,
                      category: e.target.checked ? category.id : null,
                    })
                  }
                  className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                />
                <span className="text-gray-700 group-hover:text-gray-900">
                  {category.label}
                </span>
              </div>
              <span className="text-sm text-gray-500">{category.count}</span>
            </motion.label>
          ))}
        </div>
      </FilterSection>

      {/* Price Filter */}
      <FilterSection title="Price Range" section="price">
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <motion.label
              key={range.id}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="priceRange"
                checked={filters.minPrice === range.min && filters.maxPrice === range.max}
                onChange={() =>
                  onFilterChange({
                    ...filters,
                    minPrice: range.min,
                    maxPrice: range.max,
                  })
                }
                className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500"
              />
              <span className="text-gray-700 group-hover:text-gray-900">
                {range.label}
              </span>
            </motion.label>
          ))}
        </div>
      </FilterSection>

      {/* Rating Filter */}
      <FilterSection title="Rating" section="rating">
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <motion.label
              key={rating}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="rating"
                checked={filters.rating === rating}
                onChange={() =>
                  onFilterChange({
                    ...filters,
                    rating: rating,
                  })
                }
                className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500"
              />
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-700 group-hover:text-gray-900">
                  & Up
                </span>
              </div>
            </motion.label>
          ))}
        </div>
      </FilterSection>
    </motion.div>
  );
};

export default FilterSidebar;