# Gadget Hub - MERN Stack Learning Project

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) to learn and practice modern web development. This project demonstrates how to build a complete e-commerce platform with product catalog, shopping cart, user authentication, and admin order management.

## Project Structure

```
Gadget_Hub/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (Authentication)
│   │   ├── App.js
│   │   ├── index.js
│   │   └── App.css
│   ├── public/
│   │   └── index.html
│   └── package.json
│
└── server/                 # Express backend
    ├── models/             # MongoDB schemas
    ├── routes/             # API routes
    ├── controllers/        # Route controllers
    ├── middleware/         # Custom middleware (Auth)
    ├── server.js           # Main server file
    ├── package.json
    └── .env                # Environment variables
```

## Features

### Frontend
- **Home Page** - Browse products with category filtering
- **Product Catalog** - View all products with search and filter options
- **Product Details** - Detailed product information with add to cart functionality
- **Shopping Cart** - Add, remove, and update product quantities
- **Authentication** - User login and registration
- **User Profile** - View and manage user information
- **Order History** - View previous orders

### Backend
- **Product Management** - CRUD operations for products (Admin)
- **User Authentication** - JWT-based authentication
- **Cart Management** - Add, update, and remove items
- **Order Management** - Create and track orders
- **User Profiles** - Manage user information

## Technologies Used

### Frontend
- React 18.2
- React Router DOM 6
- Axios (HTTP client)
- CSS3

### Backend
- Node.js
- Express 4.18
- MongoDB (Mongoose)
- JWT (Authentication)
- Bcryptjs (Password hashing)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with following variables:
```
MONGODB_URI=mongodb://localhost:27017/gadget_hub
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category=Computers` - Get products by category
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)

### Cart
- `GET /api/cart` - Get user's cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:productId` - Update cart item (Protected)
- `DELETE /api/cart/:productId` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user's orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `GET /api/orders/all` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

## Product Categories

The application supports the following product categories:
- Computers
- Smartphones
- Tablets
- Accessories
- Cameras
- Audio
- Wearables
- Gaming

## Sample Product Data

To add sample products, you can use MongoDB directly or create a seeding script:

```javascript
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: "MacBook Pro 14\"",
    description: "Powerful laptop with Apple's latest processor",
    price: 1999,
    category: "Computers",
    image: "https://via.placeholder.com/300",
    stock: 10,
    rating: 4.8,
    reviews: 150
  },
  // Add more products...
];

Product.insertMany(sampleProducts);
```

## User Roles

The application supports two user roles:
- **User** - Can browse products, create orders, manage cart
- **Admin** - Can manage products, view all orders, update order status

## Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens are issued upon successful login/registration
- Tokens expire in 7 days
- Protected routes require valid token in Authorization header: `Bearer <token>`

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Product reviews and ratings
- Admin dashboard
- Email notifications
- Product search and advanced filtering
- Wishlist functionality
- Order tracking
- Discount codes and coupons

## Course Information

This project is created for **CSE470** course as a full-stack e-commerce application demonstration using the MERN stack.

## License

This project is open-source and available for educational purposes.

## Contact

For questions or issues, please create an issue in the repository.
