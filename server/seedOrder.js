// This file creates a test order for the admin user
// Run with: node seedOrder.js (from server folder)

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const seedOrder = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find a regular user (create one if doesn't exist)
    let user = await User.findOne({ email: 'customer@example.com' });
    
    if (!user) {
      user = new User({
        name: 'Test Customer',
        email: 'customer@example.com',
        password: 'password123',
        role: 'user'
      });
      await user.save();
      console.log('Created test customer user');
    }

    // Get some products
    const products = await Product.find().limit(3);
    
    if (products.length === 0) {
      console.log('❌ No products found. Please run seedDatabase.js first!');
      process.exit(1);
    }

    // Create a test order
    const orderItems = products.map(product => ({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1
    }));

    const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = new Order({
      userId: user._id,
      items: orderItems,
      totalAmount,
      shippingAddress: {
        street: '123 Main Street',
        city: 'Dhaka',
        state: 'Dhaka',
        zipCode: '1000',
        country: 'Bangladesh'
      },
      status: 'pending'
    });

    await order.save();
    console.log('\n✅ Test order created successfully!');
    console.log('\n📋 Order Details:');
    console.log(`   Order ID: ${order._id}`);
    console.log(`   Customer: ${user.name} (${user.email})`);
    console.log(`   Items: ${orderItems.length}`);
    console.log(`   Total: $${totalAmount.toFixed(2)}`);
    console.log(`   Status: ${order.status}`);
    console.log('\n💡 Tip: Login as admin and go to /admin to see this order!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating test order:', error);
    process.exit(1);
  }
};

seedOrder();
