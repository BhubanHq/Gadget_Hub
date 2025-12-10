import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🔧 Gadget Hub
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Shop</Link>
          <Link to="/cart" className="nav-link">🛒 Cart</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="nav-link">{user?.name}</Link>
              <Link to="/orders" className="nav-link">Orders</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link admin-link">📊 Admin</Link>
              )}
              <button onClick={logout} className="nav-link logout-btn">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link register-btn">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
