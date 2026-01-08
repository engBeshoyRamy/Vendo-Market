export const USER_ROLES = {
  CUSTOMER: 'customer',
  VENDOR: 'vendor',
  ADMIN: 'admin'
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  OUT_OF_STOCK: 'out_of_stock',
  PENDING_APPROVAL: 'pending_approval'
};

export const VENDOR_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  SUSPENDED: 'suspended',
  REJECTED: 'rejected'
};

export const SHIPPING_METHODS = {
  STANDARD: { name: 'Standard Shipping', price: 0, days: '5-7' },
  EXPRESS: { name: 'Express Shipping', price: 9.99, days: '2-3' },
  OVERNIGHT: { name: 'Overnight Shipping', price: 19.99, days: '1' }
};

export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  PAYPAL: 'paypal',
  CASH_ON_DELIVERY: 'cod'
};

export const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Living',
  'Sports',
  'Books',
  'Beauty',
  'Toys',
  'Automotive'
];

export const PRICE_RANGES = [
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 - $50', min: 25, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: 'Over $200', min: 200, max: Infinity }
];

export const SORT_OPTIONS = [
  { label: 'Relevance', value: 'relevance' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Best Rated', value: 'rating' },
  { label: 'Most Popular', value: 'popular' }
];

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'marketplace_auth_token',
  USER_DATA: 'marketplace_user',
  CART: 'marketplace_cart',
  WISHLIST: 'marketplace_wishlist',
  RECENT_SEARCHES: 'marketplace_searches',
  THEME: 'marketplace_theme'
};

export const API_ENDPOINTS = {
  PRODUCTS: '/data/products.json',
  VENDORS: '/data/vendors.json',
  CATEGORIES: '/data/categories.json'
};

export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s-()]+$/,
  ZIP_CODE: /^\d{5}(-\d{4})?$/,
  CREDIT_CARD: /^\d{16}$/,
  CVV: /^\d{3,4}$/
};

export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_ZIP: 'Please enter a valid ZIP code',
  PASSWORD_MIN_LENGTH: 'Password must be at least 8 characters',
  PASSWORD_MISMATCH: 'Passwords do not match',
  INVALID_CARD: 'Please enter a valid card number',
  NETWORK_ERROR: 'Network error. Please try again.'
};