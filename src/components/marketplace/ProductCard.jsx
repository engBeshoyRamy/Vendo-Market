/**
 * Modern Product Card Component
 * Location: /src/components/products/ProductCard.jsx
 * REPLACE YOUR EXISTING ProductCard WITH THIS
 */

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Eye, Star, Zap, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useWishlistStore from "../../store/wishlistStore";

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => { 
  const toggleWishlist = useWishlistStore(state => state.toggleItem);
  const isInWishlist = useWishlistStore(state => state.isInWishlist(product.id));
  
  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleViewProduct = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={handleViewProduct}
      className="group relative bg-white rounded-2xl shadow-soft hover:shadow-xl overflow-hidden cursor-pointer border border-gray-100"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-square">
        {/* Image */}
        <motion.img
          src={product.image}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}

        {/* Gradient Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          <AnimatePresence>
            {product.isNew && (
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                className="inline-flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
              >
                <Zap size={12} className="fill-current" />
                NEW
              </motion.span>
            )}
            {product.discount && (
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
              >
                <TrendingUp size={12} />-{product.discount}%
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Wishlist Button - UPDATE */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full shadow-lg backdrop-blur-sm transition-all ${
            isInWishlist
              ? "bg-red-500 text-white"
              : "bg-white/90 text-gray-700 hover:bg-red-50"
          }`}
        >
          <Heart size={18} className={isInWishlist ? "fill-current" : ""} />
        </motion.button>

        {/* Hover Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 20,
          }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 left-4 right-4 flex items-center gap-2 z-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex-1 bg-white text-gray-900 px-4 py-3 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleViewProduct}
            className="bg-white text-gray-900 p-3 rounded-xl shadow-xl hover:shadow-2xl transition-all"
          >
            <Eye size={18} />
          </motion.button>
        </motion.div>

        {/* Stock Warning */}
        {product.stock > 0 && product.stock < 10 && (
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute bottom-4 left-4 bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm"
          >
            Only {product.stock} left!
          </motion.div>
        )}

        {/* Out of Stock */}
        {product.stock === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-20"
          >
            <span className="bg-red-600 text-white font-bold px-6 py-3 rounded-xl shadow-2xl">
              OUT OF STOCK
            </span>
          </motion.div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5 space-y-3">
        {/* Vendor Badge */}
        <span className="inline-block text-xs text-primary-600 font-semibold uppercase tracking-wider bg-primary-50 px-3 py-1 rounded-full">
          {product.vendorName}
        </span>

        {/* Product Name */}
        <h3 className="font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 font-medium">
            {product.rating}
          </span>
          <span className="text-sm text-gray-400">({product.reviews})</span>
        </div>

        {/* Price Section */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              ${product.price}
            </span>
          </div>

          {product.stock > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="p-2.5 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-xl hover:shadow-lg hover:shadow-primary-500/50 transition-all"
            >
              <ShoppingCart size={18} />
            </motion.button>
          )}
        </div>

        {/* Discount Savings */}
        {product.discount && product.originalPrice && (
          <div className="flex items-center gap-2 text-xs text-green-600 font-semibold bg-green-50 px-3 py-1.5 rounded-lg">
            <TrendingUp size={14} />
            You save ${(product.originalPrice - product.price).toFixed(2)}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
