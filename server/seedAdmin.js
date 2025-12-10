// This file creates an admin user in the database
// Run with: node seedAdmin.js (from server folder)

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@gadgethub.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('Email: admin@gadgethub.com');
      console.log('Password: admin123');
      process.exit(0);
    }

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@gadgethub.com',
      password: 'admin123', // Will be hashed by the pre-save hook
      role: 'admin'
    });

    await adminUser.save();
    console.log('\n✅ Admin user created successfully!');
    console.log('\n📋 Admin Login Credentials:');
    console.log('   Email: admin@gadgethub.com');
    console.log('   Password: admin123');
    console.log('\n⚠️  IMPORTANT: Change the admin password after first login!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

seedAdmin();
