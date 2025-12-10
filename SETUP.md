# Gadget Hub Setup Guide for CSE470

## Quick Start Guide

This guide will help you set up and run the Gadget Hub e-commerce application.

## Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download here](https://www.mongodb.com/try/download/community)
- A code editor (VS Code recommended)

## Step 1: Clone/Set Up the Repository

```bash
cd Gadget_Hub
```

## Step 2: Set Up MongoDB

### Option A: Using Local MongoDB
1. Download and install MongoDB Community Edition
2. Start MongoDB service:
   - On Windows: `mongod`
   - On Mac: `brew services start mongodb-community`
   - On Linux: `sudo systemctl start mongod`

### Option B: Using MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get your connection string
4. Update the `.env` file in the `server` folder with your connection string

## Step 3: Backend Setup

### Install Dependencies
```bash
cd server
npm install
```

### Configure Environment Variables
Create or update the `.env` file in the `server` folder:

```
MONGODB_URI=mongodb://localhost:27017/gadget_hub
PORT=5000
JWT_SECRET=your_secure_secret_key_here_change_in_production
NODE_ENV=development
```

### Start the Backend Server
```bash
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

## Step 4: Frontend Setup (In a new terminal)

### Install Dependencies
```bash
cd client
npm install
```

### Start the React Application
```bash
npm start
```

The application will automatically open at `http://localhost:3000`

## Step 5: Test the Application

### Test Features

1. **Browse Products**
   - Visit the home page
   - Click on categories or shop
   - View product details

2. **User Registration**
   - Click "Register" in header
   - Create a new account with email and password

3. **User Login**
   - Click "Login"
   - Enter your credentials

4. **Shopping**
   - Add products to cart
   - View cart and modify quantities
   - Proceed to checkout

5. **Orders**
   - After checkout, view order history

## Adding Sample Products

To add products to your database, use MongoDB Compass or MongoDB Shell:

### Using MongoDB Shell
```bash
mongosh
```

```javascript
use gadget_hub

db.products.insertMany([
  {
    name: "MacBook Pro 14\"",
    description: "Powerful laptop with Apple's latest processor and stunning display",
    price: 1999,
    category: "Computers",
    image: "https://via.placeholder.com/300?text=MacBook+Pro",
    stock: 10,
    rating: 4.8,
    reviews: 150
  },
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with advanced camera system and fast processor",
    price: 999,
    category: "Smartphones",
    image: "https://via.placeholder.com/300?text=iPhone+15",
    stock: 15,
    rating: 4.7,
    reviews: 200
  },
  {
    name: "iPad Air",
    description: "Versatile tablet for work and entertainment",
    price: 599,
    category: "Tablets",
    image: "https://via.placeholder.com/300?text=iPad+Air",
    stock: 8,
    rating: 4.6,
    reviews: 120
  },
  {
    name: "AirPods Pro",
    description: "Premium wireless earbuds with noise cancellation",
    price: 249,
    category: "Audio",
    image: "https://via.placeholder.com/300?text=AirPods+Pro",
    stock: 25,
    rating: 4.5,
    reviews: 300
  },
  {
    name: "Apple Watch Series 9",
    description: "Smartwatch with health and fitness features",
    price: 399,
    category: "Wearables",
    image: "https://via.placeholder.com/300?text=Apple+Watch",
    stock: 12,
    rating: 4.4,
    reviews: 180
  }
])
```

## Troubleshooting

### Issue: MongoDB connection error
**Solution:** 
- Check MongoDB is running
- Verify MONGODB_URI in .env is correct
- For local: ensure `mongod` process is running

### Issue: Port 5000 already in use
**Solution:**
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill the process using port 5000

### Issue: Port 3000 already in use
**Solution:**
- The app will ask to run on another port, press `Y`
- Or manually run: `PORT=3001 npm start`

### Issue: NPM dependencies conflict
**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

### Issue: CORS errors
**Solution:**
- Ensure backend is running on port 5000
- Check proxy setting in `client/package.json` is `"proxy": "http://localhost:5000"`

## Project Features

### Implemented Features ✅
- User authentication (Register/Login)
- Product listing and filtering
- Product details page
- Shopping cart management
- Order creation and tracking
- User profile management
- Admin product management endpoints
- JWT-based authentication
- Password hashing with bcrypt

### Code Organization
- **Components**: Reusable UI components
- **Pages**: Full page components with routes
- **Context**: Global state management (Auth)
- **Controllers**: Business logic for routes
- **Models**: MongoDB schemas
- **Middleware**: Authentication and authorization

## Submitting for CSE470

Make sure to include:
1. **README.md** - Project documentation ✅
2. **Complete source code** - All files ✅
3. **Environment setup guide** - This file ✅
4. **Sample data** - Insert sample products ✅
5. **API documentation** - Included in README ✅

## Contact & Support

If you encounter any issues:
1. Check the README.md for detailed information
2. Review error messages in browser console (F12)
3. Check server logs in terminal
4. Verify all environment variables are set correctly

## Notes for Instructor

- Default JWT secret is for development only
- No payment gateway integrated (use mock checkout)
- Database uses local MongoDB (setup instructions provided)
- All API endpoints are functional and tested
- Application is responsive on mobile devices

Good luck with your CSE470 submission! 🚀
