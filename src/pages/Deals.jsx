import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, Percent, TrendingDown } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import storageService from '../services/storageService';
import useCartStore from '../store/cartStore';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const addItem = useCartStore(state => state.addItem);
  const toggleCart = useCartStore(state => state.toggleCart);

  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    // Load products with discounts
    const products = storageService.get('products') || [];
    const discountedProducts = products.filter(p => p.discount && p.status === 'approved');
    setDeals(discountedProducts);

    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (product) => {
    addItem(product);
    toggleCart();
  };

  const stats = [
    { icon: Percent, label: 'Up to 50% Off', color: 'text-red-500' },
    { icon: Zap, label: 'Flash Deals', color: 'text-yellow-500' },
    { icon: TrendingDown, label: 'Best Prices', color: 'text-green-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <Zap size={64} className="text-yellow-300" />
            </motion.div>
            
            <h1 className="text-6xl font-bold mb-4">🔥 Hot Deals Today!</h1>
            <p className="text-2xl mb-8">Don't miss out on amazing discounts</p>

            {/* Countdown Timer */}
            <div className="flex justify-center gap-4 mb-8">
              {[
                { value: timeLeft.hours, label: 'Hours' },
                { value: timeLeft.minutes, label: 'Minutes' },
                { value: timeLeft.seconds, label: 'Seconds' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="bg-white/20 backdrop-blur-md rounded-2xl p-6 min-w-[100px]"
                >
                  <div className="text-5xl font-bold">{String(item.value).padStart(2, '0')}</div>
                  <div className="text-sm uppercase tracking-wider mt-2">{item.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 flex-wrap">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full"
                >
                  <stat.icon className={stat.color} size={24} />
                  <span className="font-semibold">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Limited Time Offers
          </h2>
          <p className="text-xl text-gray-600">
            {deals.length} amazing deals available now
          </p>
        </motion.div>

        <ProductGrid
          products={deals}
          onAddToCart={handleAddToCart}
          onAddToWishlist={(product) => console.log('Wishlist:', product)}
        />

        {deals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Clock size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              No active deals right now
            </h3>
            <p className="text-gray-600">Check back soon for amazing offers!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Deals;