/**
 * Product Generator - Creates bulk products for each category
 * Location: /src/data/productGenerator.js
 */

const vendors = [
  { id: 'vendor_1', name: 'Tech World' },
  { id: 'vendor_2', name: 'Gadget Store' },
  { id: 'vendor_3', name: 'Fashion Hub' },
  { id: 'vendor_4', name: 'Sports Zone' },
  { id: 'vendor_5', name: 'Book Haven' },
];

// Sample images by category (Unsplash)
const categoryImages = {
  electronics: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?w=500',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
  ],
  fashion: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    'https://images.unsplash.com/photo-1549062572-544a64fb0c56?w=500',
  ],
  'home-garden': [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=500',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    'https://images.unsplash.com/photo-1538688273852-e29027c0c176?w=500',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500',
  ],
  sports: [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500',
    'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500',
    'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500',
  ],
  books: [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500',
  ],
  toys: [
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500',
    'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500',
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500',
  ],
  beauty: [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500',
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500',
  ],
  automotive: [
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500',
    'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=500',
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500',
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500',
    'https://images.unsplash.com/photo-1589243262169-d0d46b19638a?w=500',
  ],
};

/**
 * Generate products for a specific category
 * @param {string} categoryId - Category identifier
 * @param {string} categoryName - Category display name
 * @param {number} count - Number of products to generate
 * @returns {Array} Array of product objects
 */
export const generateProducts = (categoryId, categoryName, count = 100) => {
  const products = [];
  const images = categoryImages[categoryId] || categoryImages.electronics;
  
  for (let i = 1; i <= count; i++) {
    const vendor = vendors[Math.floor(Math.random() * vendors.length)];
    const basePrice = Math.floor(Math.random() * 500) + 20;
    const hasDiscount = Math.random() > 0.6;
    const discount = hasDiscount ? Math.floor(Math.random() * 40) + 10 : 0;
    const originalPrice = hasDiscount ? Math.floor(basePrice / (1 - discount / 100)) : null;
    
    products.push({
      id: `prod_${categoryId}_${i}_${Date.now()}`,
      name: `${categoryName} Product ${i}`,
      description: `High-quality ${categoryName.toLowerCase()} product with excellent features. Perfect for daily use and long-lasting durability. Item #${i} in our collection.`,
      price: basePrice,
      originalPrice: originalPrice,
      discount: discount || null,
      image: images[i % images.length],
      category: categoryName,
      categoryId: categoryId,
      vendorId: vendor.id,
      vendorName: vendor.name,
      stock: Math.floor(Math.random() * 200) + 10,
      status: 'approved',
      rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 - 5.0
      reviews: Math.floor(Math.random() * 500) + 10,
      isNew: Math.random() > 0.85,
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }
  
  return products;
};

/**
 * Generate specific product names based on category
 */
const productNames = {
  electronics: [
    'Wireless Headphones', 'Smartphone', 'Laptop', 'Tablet', 'Smart Watch',
    'Bluetooth Speaker', 'Gaming Mouse', 'Mechanical Keyboard', 'Monitor',
    'Webcam', 'External SSD', 'Power Bank', 'USB Cable', 'Phone Case'
  ],
  fashion: [
    'Cotton T-Shirt', 'Denim Jeans', 'Leather Jacket', 'Running Shoes',
    'Sneakers', 'Dress', 'Hoodie', 'Polo Shirt', 'Backpack', 'Watch',
    'Sunglasses', 'Belt', 'Wallet', 'Scarf'
  ],
  'home-garden': [
    'Coffee Table', 'Sofa', 'Bed Frame', 'Dining Chair', 'Lamp',
    'Rug', 'Curtains', 'Vase', 'Picture Frame', 'Storage Box',
    'Garden Tools', 'Plant Pot', 'Watering Can', 'Outdoor Furniture'
  ],
  sports: [
    'Yoga Mat', 'Dumbbell Set', 'Resistance Bands', 'Treadmill',
    'Exercise Bike', 'Protein Shaker', 'Tennis Racket', 'Basketball',
    'Soccer Ball', 'Camping Tent', 'Sleeping Bag', 'Hiking Boots'
  ],
  books: [
    'Fiction Novel', 'Mystery Thriller', 'Self-Help Book', 'Cookbook',
    'Biography', 'Science Fiction', 'Romance Novel', 'Children Book',
    'Comic Book', 'Educational Guide', 'Magazine', 'Journal'
  ],
  toys: [
    'Action Figure', 'Board Game', 'Puzzle', 'Building Blocks',
    'Remote Control Car', 'Doll', 'Stuffed Animal', 'Play-Doh Set',
    'Video Game', 'LEGO Set', 'Card Game', 'Educational Toy'
  ],
  beauty: [
    'Face Cream', 'Lipstick', 'Mascara', 'Perfume', 'Shampoo',
    'Hair Conditioner', 'Body Lotion', 'Face Mask', 'Nail Polish',
    'Makeup Brush Set', 'Serum', 'Sunscreen', 'Eye Shadow'
  ],
  automotive: [
    'Car Charger', 'Phone Holder', 'Floor Mats', 'Air Freshener',
    'Seat Covers', 'Dash Cam', 'Tire Pressure Gauge', 'Jump Starter',
    'Car Vacuum', 'Wiper Blades', 'LED Lights', 'Steering Wheel Cover'
  ],
};

/**
 * Generate realistic products with proper names
 */
export const generateRealisticProducts = (categoryId, categoryName, count = 100) => {
  const products = [];
  const images = categoryImages[categoryId] || categoryImages.electronics;
  const names = productNames[categoryId] || productNames.electronics;
  
  for (let i = 0; i < count; i++) {
    const vendor = vendors[Math.floor(Math.random() * vendors.length)];
    const baseName = names[i % names.length];
    const variant = Math.floor(i / names.length) + 1;
    const productName = variant > 1 ? `${baseName} - Model ${variant}` : baseName;
    
    const basePrice = Math.floor(Math.random() * 500) + 20;
    const hasDiscount = Math.random() > 0.6;
    const discount = hasDiscount ? Math.floor(Math.random() * 40) + 10 : 0;
    const originalPrice = hasDiscount ? Math.floor(basePrice / (1 - discount / 100)) : null;
    
    products.push({
      id: `prod_${categoryId}_${i + 1}`,
      name: productName,
      description: `Premium ${productName.toLowerCase()} with excellent quality and performance. Features modern design, durability, and value for money.`,
      price: basePrice,
      originalPrice: originalPrice,
      discount: discount || null,
      image: images[i % images.length],
      category: categoryName,
      categoryId: categoryId,
      vendorId: vendor.id,
      vendorName: vendor.name,
      stock: Math.floor(Math.random() * 200) + 10,
      status: 'approved',
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
      reviews: Math.floor(Math.random() * 500) + 10,
      isNew: Math.random() > 0.85,
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }
  
  return products;
};