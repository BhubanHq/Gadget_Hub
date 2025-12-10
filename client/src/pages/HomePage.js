import React from 'react';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import './HomePage.css';

const HomePage = () => {
  const categories = [
    'Computers',
    'Smartphones',
    'Tablets',
    'Accessories',
    'Cameras',
    'Audio',
    'Wearables',
    'Gaming'
  ];

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Gadget Hub</h1>
          <p>Everything you need in tech & gadgets</p>
          <Link to="/products" className="cta-button">Start shopping</Link>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by category</h2>
        <div className="category-grid">
          {categories.map(cat => (
            <Link key={cat} to={`/products?category=${cat}`} className="category-card">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section className="featured">
        <h2>Featured items</h2>
        <ProductList />
      </section>
    </div>
  );
};

export default HomePage;
