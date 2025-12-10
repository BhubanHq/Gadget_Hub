// This file can be run with: node seedDatabase.js (from server folder)
// Make sure MongoDB is running before executing this script

const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const User = require('./models/User');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Sample products
    const sampleProducts = [
      {
        name: 'MacBook Pro 16" M3 Max',
        description: 'Powerful laptop with Apple M3 Max processor, 36GB unified memory, perfect for professionals',
        price: 3499,
        category: 'Computers',
        image: 'https://via.placeholder.com/300?text=MacBook+Pro',
        stock: 8,
        rating: 4.9,
        reviews: 245
      },
      {
        name: 'Dell XPS 15',
        description: 'Premium Windows laptop with InfinityEdge display and RTX 4060 graphics',
        price: 2299,
        category: 'Computers',
        image: 'https://via.placeholder.com/300?text=Dell+XPS',
        stock: 12,
        rating: 4.7,
        reviews: 189
      },
      {
        name: 'iPhone 15 Pro Max',
        description: 'Latest iPhone with A17 Pro chip, advanced camera system, and titanium design',
        price: 1199,
        category: 'Smartphones',
        image: 'https://via.placeholder.com/300?text=iPhone+15',
        stock: 20,
        rating: 4.8,
        reviews: 312
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'High-end Android phone with Galaxy AI features and 200MP camera',
        price: 1299,
        category: 'Smartphones',
        image: 'https://via.placeholder.com/300?text=Samsung+S24',
        stock: 15,
        rating: 4.7,
        reviews: 278
      },
      {
        name: 'iPad Pro 12.9"',
        description: 'Tablet with M2 chip, stunning Liquid Retina XDR display, and Apple Pencil support',
        price: 1099,
        category: 'Tablets',
        image: 'https://via.placeholder.com/300?text=iPad+Pro',
        stock: 10,
        rating: 4.8,
        reviews: 198
      },
      {
        name: 'Samsung Galaxy Tab S9 Ultra',
        description: 'Premium Android tablet with 120Hz AMOLED display and S Pen included',
        price: 1199,
        category: 'Tablets',
        image: 'https://via.placeholder.com/300?text=Galaxy+Tab',
        stock: 8,
        rating: 4.6,
        reviews: 145
      },
      {
        name: 'Sony WH-1000XM5 Headphones',
        description: 'Industry-leading noise cancellation wireless headphones with 30-hour battery',
        price: 399,
        category: 'Audio',
        image: 'https://via.placeholder.com/300?text=Sony+WH1000',
        stock: 25,
        rating: 4.8,
        reviews: 456
      },
      {
        name: 'AirPods Pro 2',
        description: 'Premium wireless earbuds with active noise cancellation and adaptive audio',
        price: 249,
        category: 'Audio',
        image: 'https://via.placeholder.com/300?text=AirPods+Pro',
        stock: 30,
        rating: 4.7,
        reviews: 524
      },
      {
        name: 'Canon EOS R6 Mark II',
        description: 'Professional mirrorless camera with 20MP sensor and 4K 60fps video',
        price: 2499,
        category: 'Cameras',
        image: 'https://via.placeholder.com/300?text=Canon+EOS+R6',
        stock: 5,
        rating: 4.9,
        reviews: 87
      },
      {
        name: 'Sony Alpha 7R V',
        description: 'High-resolution 61MP mirrorless camera for professional photographers',
        price: 3998,
        category: 'Cameras',
        image: 'https://via.placeholder.com/300?text=Sony+Alpha',
        stock: 3,
        rating: 4.8,
        reviews: 52
      },
      {
        name: 'Apple Watch Series 9',
        description: 'Smartwatch with always-on retina display and comprehensive health features',
        price: 399,
        category: 'Wearables',
        image: 'https://via.placeholder.com/300?text=Apple+Watch',
        stock: 18,
        rating: 4.6,
        reviews: 234
      },
      {
        name: 'Garmin Epix',
        description: 'Premium GPS smartwatch with AMOLED display and multi-GNSS support',
        price: 799,
        category: 'Wearables',
        image: 'https://via.placeholder.com/300?text=Garmin+Epix',
        stock: 7,
        rating: 4.5,
        reviews: 98
      },
      {
        name: 'PlayStation 5',
        description: 'Latest gaming console with 825GB storage and ray tracing support',
        price: 499,
        category: 'Gaming',
        image: 'https://via.placeholder.com/300?text=PS5',
        stock: 12,
        rating: 4.7,
        reviews: 678
      },
      {
        name: 'Xbox Series X',
        description: 'Most powerful gaming console with 12 TFLOPS GPU and Game Pass',
        price: 499,
        category: 'Gaming',
        image: 'https://via.placeholder.com/300?text=Xbox+Series+X',
        stock: 10,
        rating: 4.6,
        reviews: 567
      },
      {
        name: 'Magic Mouse',
        description: 'Wireless multi-touch mouse with gesture control',
        price: 79,
        category: 'Accessories',
        image: 'https://via.placeholder.com/300?text=Magic+Mouse',
        stock: 40,
        rating: 4.3,
        reviews: 156
      },
      {
        name: 'Keychron K2 Pro Mechanical Keyboard',
        description: 'Wireless mechanical keyboard with hot-swap switches and RGB lighting',
        price: 149,
        category: 'Accessories',
        image: 'https://via.placeholder.com/300?text=Keychron',
        stock: 22,
        rating: 4.7,
        reviews: 289
      },
      {
        name: 'USB-C Hub 7-in-1',
        description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader',
        price: 49,
        category: 'Accessories',
        image: 'https://via.placeholder.com/300?text=USB+Hub',
        stock: 50,
        rating: 4.5,
        reviews: 412
      },
      {
        name: 'Samsung 4TB SSD',
        description: '990 Pro NVMe SSD with PCIe 4.0 support and 7GB/s read speed',
        price: 399,
        category: 'Accessories',
        image: 'https://via.placeholder.com/300?text=Samsung+SSD',
        stock: 15,
        rating: 4.8,
        reviews: 203
      }
    ];

    // Insert products
    await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${sampleProducts.length} products`);

    console.log('\n📊 Sample Database Seeding Complete!');
    console.log('Next steps:');
    console.log('1. Start your server: npm run dev');
    console.log('2. Start your client: npm start');
    console.log('3. Register a new account or login');
    console.log('4. Browse products and test the application\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
