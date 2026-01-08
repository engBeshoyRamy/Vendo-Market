import { motion } from "framer-motion";
import {
  ArrowRight,
  ShoppingBag,
  TrendingUp,
  Shield,
  Truck,
  Sparkles,
  Zap,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/products/ProductGrid";
import useCartStore from "../store/cartStore";

const Home = () => {
  const addItem = useCartStore((state) => state.addItem);
  const toggleCart = useCartStore((state) => state.toggleCart);

  // Mock featured products
  const featuredProducts = [
    {
      id: "1",
      name: "Premium Wireless Headphones",
      price: 299.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      rating: 4.5,
      reviews: 128,
      vendorName: "Tech World",
      stock: 50,
      isNew: true,
    },
    {
      id: "2",
      name: "Smart Watch Pro",
      price: 449.99,
      originalPrice: 549.99,
      discount: 18,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      rating: 4.8,
      reviews: 256,
      vendorName: "Gadget Store",
      stock: 30,
    },
    {
      id: "3",
      name: "Designer Handbag",
      price: 189.99,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
      rating: 4.6,
      reviews: 89,
      vendorName: "Fashion Hub",
      stock: 20,
    },
    {
      id: "4",
      name: "Running Shoes",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      rating: 4.7,
      reviews: 342,
      vendorName: "Sports Zone",
      stock: 100,
    },
  ];

  const handleAddToCart = (product) => {
    addItem(product);
    toggleCart();
  };

  const features = [
    {
      icon: ShoppingBag,
      title: "Curated Selection",
      description: "Handpicked products from trusted vendors worldwide",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Buyer Protection",
      description: "Secure checkout with full purchase protection",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Truck,
      title: "Express Shipping",
      description: "Fast delivery with real-time tracking",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description: "Premium quality products with easy returns",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const stats = [
    { value: "50K+", label: "Products" },
    { value: "10K+", label: "Vendors" },
    { value: "100K+", label: "Customers" },
    { value: "4.8★", label: "Rating" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Hero with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white mb-6"
              >
                <Sparkles size={16} className="text-yellow-400" />
                <span className="text-sm font-medium">
                  Trusted by 100K+ customers
                </span>
              </motion.div>

              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Shop Smarter,
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Live Better
                </span>
              </h1>

              <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-xl">
                Discover amazing products from verified vendors. Quality
                guaranteed, prices unmatched.
              </p>

              {/* Buttons with Better Styling */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
                  >
                    Explore Products
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </motion.button>
                </Link>

                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-xl font-semibold text-lg hover:bg-white hover:text-slate-900 transition-all"
                  >
                    Sell on Platform
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Image with Glow Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-3xl blur-3xl opacity-30 animate-pulse" />
                <img
                  src="https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvcHBpbmclMjBjYXJ0fGVufDB8fDB8fHww"
                  alt="Shopping"
                  className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Features Section - Card Grid */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience shopping like never before
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 overflow-hidden">
                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 transition-opacity" />

                  {/* Icon with Gradient */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <feature.icon size={32} className="text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full text-purple-700 font-semibold text-sm mb-4">
              <Zap size={16} />
              Hot Deals
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Handpicked by our experts, loved by our customers
            </p>
          </motion.div>

          <ProductGrid
            products={featuredProducts}
            onAddToCart={handleAddToCart}
            onAddToWishlist={(product) =>
              console.log("Add to wishlist:", product)
            }
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/products">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 transition-all shadow-lg inline-flex items-center gap-2"
              >
                Browse All Products
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Modern Design */}
      <section className="py-24 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full mb-8">
              <TrendingUp size={20} />
              <span className="font-semibold">
                Join 10,000+ Successful Vendors
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Ready to Start Your
              <span className="block">Business Journey?</span>
            </h2>

            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Transform your products into profit. Join our marketplace today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-5 bg-white text-purple-600 rounded-xl font-bold text-lg shadow-2xl"
                >
                  Start Selling Today
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
