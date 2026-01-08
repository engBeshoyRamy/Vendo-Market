/**
 * Products Index - Aggregates all category products
 * Location: /src/data/products/index.js
 * 
 * This file generates all products for all categories
 * Total: 10 categories × 120 products = 1,200 products
 */

import { generateRealisticProducts } from '../../data/productGenerator';

// Generate 120 products per category (1,200 total)
export const electronicsProducts = generateRealisticProducts('electronics', 'Electronics', 120);
export const fashionProducts = generateRealisticProducts('fashion', 'Fashion', 120);
export const homeGardenProducts = generateRealisticProducts('home-garden', 'Home & Garden', 120);
export const sportsProducts = generateRealisticProducts('sports', 'Sports & Outdoors', 120);
export const booksProducts = generateRealisticProducts('books', 'Books & Media', 120);
export const toysProducts = generateRealisticProducts('toys', 'Toys & Games', 120);
export const beautyProducts = generateRealisticProducts('beauty', 'Health & Beauty', 120);
export const automotiveProducts = generateRealisticProducts('automotive', 'Automotive', 120);
export const petProducts = generateRealisticProducts('pet-supplies', 'Pet Supplies', 120);
export const officeProducts = generateRealisticProducts('office', 'Office Supplies', 120);

/**
 * All products combined (1,200 products)
 */
export const allProducts = [
  ...electronicsProducts,
  ...fashionProducts,
  ...homeGardenProducts,
  ...sportsProducts,
  ...booksProducts,
  ...toysProducts,
  ...beautyProducts,
  ...automotiveProducts,
  ...petProducts,
  ...officeProducts,
];

/**
 * Get products by category
 */
export const getProductsByCategory = (categoryId) => {
  const categoryMap = {
    'electronics': electronicsProducts,
    'fashion': fashionProducts,
    'home-garden': homeGardenProducts,
    'sports': sportsProducts,
    'books': booksProducts,
    'toys': toysProducts,
    'beauty': beautyProducts,
    'automotive': automotiveProducts,
    'pet-supplies': petProducts,
    'office': officeProducts,
  };
  
  return categoryMap[categoryId] || [];
};

/**
 * Product statistics
 */
export const productStats = {
  totalProducts: allProducts.length,
  categoriesCount: 10,
  productsPerCategory: 120,
  categories: {
    electronics: electronicsProducts.length,
    fashion: fashionProducts.length,
    homeGarden: homeGardenProducts.length,
    sports: sportsProducts.length,
    books: booksProducts.length,
    toys: toysProducts.length,
    beauty: beautyProducts.length,
    automotive: automotiveProducts.length,
    petSupplies: petProducts.length,
    office: officeProducts.length,
  }
};

console.log('📦 Products loaded:', productStats);