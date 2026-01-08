import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Site footer with links, newsletter, and social media
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { label: 'All Products', path: '/products' },
        { label: 'Categories', path: '/categories' },
        { label: 'Deals & Offers', path: '/deals' },
        { label: 'New Arrivals', path: '/new-arrivals' },
        { label: 'Best Sellers', path: '/best-sellers' },
      ]
    },
    {
      title: 'Customer Service',
      links: [
        { label: 'Help Center', path: '/help' },
        { label: 'Track Order', path: '/track-order' },
        { label: 'Returns & Refunds', path: '/returns' },
        { label: 'Shipping Info', path: '/shipping' },
        { label: 'FAQ', path: '/faq' },
      ]
    },
    {
      title: 'About Us',
      links: [
        { label: 'Our Story', path: '/about' },
        { label: 'Become a Vendor', path: '/become-vendor' },
        { label: 'Careers', path: '/careers' },
        { label: 'Press', path: '/press' },
        { label: 'Blog', path: '/blog' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', path: '/privacy' },
        { label: 'Terms of Service', path: '/terms' },
        { label: 'Cookie Policy', path: '/cookies' },
        { label: 'Accessibility', path: '/accessibility' },
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: '#', color: 'hover:bg-blue-600' },
    { icon: Twitter, label: 'Twitter', url: '#', color: 'hover:bg-sky-500' },
    { icon: Instagram, label: 'Instagram', url: '#', color: 'hover:bg-pink-600' },
    { icon: Youtube, label: 'YouTube', url: '#', color: 'hover:bg-red-600' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="text-white" size={24} />
                </div>
                <span className="text-2xl font-bold text-white">VendoMarket</span>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Your one-stop destination for quality products from trusted vendors worldwide. 
                Shop with confidence and enjoy the best deals.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone size={16} className="text-primary-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail size={16} className="text-primary-500" />
                  <span>support@VendoMarket.com</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin size={16} className="text-primary-500 mt-1" />
                  <span>123 Commerce St, New York, NY 10001</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Links Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 mb-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-primary-100 mb-6">
              Get exclusive deals, latest products, and special offers delivered to your inbox!
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
            <p className="text-primary-100 text-sm mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm"
            >
              © {currentYear} ENG.Beshoy Ramy (VendoMarket). All rights reserved.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>

            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <span className="text-gray-400 text-sm mr-2">We Accept:</span>
              {['visa', 'mastercard', 'paypal', 'amex'].map((method) => (
                <div
                  key={method}
                  className="w-10 h-7 bg-white rounded flex items-center justify-center text-xs font-semibold text-gray-700 capitalize"
                >
                  {method.slice(0, 4)}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              ✓
            </div>
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              ✓
            </div>
            <span>Free Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
              ✓
            </div>
            <span>24/7 Support</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
              ✓
            </div>
            <span>Money Back Guarantee</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;