import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Laptop, Shirt, Dumbbell, Home as HomeIcon, Book, Watch, ArrowRight, Package } from 'lucide-react';

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: Laptop,
      count: '2,345',
      gradient: 'from-blue-500 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500'
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: Shirt,
      count: '3,456',
      gradient: 'from-pink-500 to-rose-500',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500'
    },
    {
      id: 'sports',
      name: 'Sports',
      icon: Dumbbell,
      count: '1,234',
      gradient: 'from-orange-500 to-red-500',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500'
    },
    {
      id: 'home',
      name: 'Home & Garden',
      icon: HomeIcon,
      count: '1,890',
      gradient: 'from-green-500 to-emerald-500',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500'
    },
    {
      id: 'books',
      name: 'Books',
      icon: Book,
      count: '4,567',
      gradient: 'from-purple-500 to-indigo-500',
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: Watch,
      count: '2,890',
      gradient: 'from-yellow-500 to-amber-500',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500'
    }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/products?category=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-full text-blue-700 font-semibold text-sm mb-6">
            <Package size={20} />
            <span>Explore Our Collections</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Browse by Category
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explore 10 categories with over 1,200 products
          </p>
        </motion.div>

        {/* Modern Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => handleCategoryClick(category.id)}
              className="group cursor-pointer"
            >
              {/* Card Container */}
              <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100">
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-60 group-hover:opacity-75 transition-opacity duration-300`} />
                  
                  {/* Icon */}
                  <div className="absolute top-6 right-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border-2 border-white/40 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <category.icon size={32} className="text-white" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {category.count} Products
                  </p>
                  
                  {/* Browse Button */}
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-semibold group-hover:text-blue-700">
                      Browse Collection
                    </span>
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                      <ArrowRight size={20} className="text-blue-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>

                {/* Shine Effect on Hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;