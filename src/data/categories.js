/**
 * Categories Configuration
 * Location: /src/data/categories.js
 */

export const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets, computers, and tech accessories',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
    subcategories: ['Laptops', 'Smartphones', 'Headphones', 'Cameras', 'Smart Home'],
    color: '#3B82F6'
  },
  {
    id: 'fashion',
    name: 'Fashion & Clothing',
    slug: 'fashion',
    description: 'Trendy apparel, shoes, and accessories',
    icon: '👗',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500',
    subcategories: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'],
    color: '#EC4899'
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Furniture, décor, and gardening essentials',
    icon: '🏡',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500',
    subcategories: ['Furniture', 'Kitchen', 'Bedding', 'Garden', 'Tools'],
    color: '#10B981'
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports',
    description: 'Fitness equipment and outdoor gear',
    icon: '⚽',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500',
    subcategories: ['Fitness', 'Camping', 'Cycling', 'Team Sports', 'Water Sports'],
    color: '#F59E0B'
  },
  {
    id: 'books',
    name: 'Books & Media',
    slug: 'books',
    description: 'Books, e-books, and educational materials',
    icon: '📚',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500',
    subcategories: ['Fiction', 'Non-Fiction', 'Educational', 'Comics', 'Magazines'],
    color: '#8B5CF6'
  },
  {
    id: 'toys',
    name: 'Toys & Games',
    slug: 'toys',
    description: 'Fun toys, board games, and entertainment',
    icon: '🎮',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500',
    subcategories: ['Action Figures', 'Board Games', 'Puzzles', 'Educational', 'Outdoor Toys'],
    color: '#EF4444'
  },
  {
    id: 'beauty',
    name: 'Health & Beauty',
    slug: 'beauty',
    description: 'Skincare, cosmetics, and wellness products',
    icon: '💄',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
    subcategories: ['Skincare', 'Makeup', 'Hair Care', 'Fragrance', 'Wellness'],
    color: '#F472B6'
  },
  {
    id: 'automotive',
    name: 'Automotive',
    slug: 'automotive',
    description: 'Car parts, accessories, and maintenance',
    icon: '🚗',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500',
    subcategories: ['Parts', 'Accessories', 'Tools', 'Electronics', 'Care Products'],
    color: '#6366F1'
  },
  {
    id: 'pet-supplies',
    name: 'Pet Supplies',
    slug: 'pet-supplies',
    description: 'Everything for your furry friends',
    icon: '🐾',
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=500',
    subcategories: ['Food', 'Toys', 'Health', 'Accessories', 'Grooming'],
    color: '#14B8A6'
  },
  {
    id: 'office',
    name: 'Office Supplies',
    slug: 'office',
    description: 'Stationery, furniture, and office essentials',
    icon: '📎',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500',
    subcategories: ['Stationery', 'Furniture', 'Electronics', 'Organization', 'Art Supplies'],
    color: '#06B6D4'
  }
];

export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id);
};

export const getCategoryBySlug = (slug) => {
  return categories.find(cat => cat.slug === slug);
};