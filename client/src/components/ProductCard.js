import React from 'react';
import { Link } from 'react-router-dom';
import { convertToBDT } from '../config/currencyConfig';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-rating">
          <span className="stars">⭐ {product.rating}</span>
          <span className="reviews">({product.reviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">৳{convertToBDT(product.price)}</span>
          <span className="product-stock">
            {product.stock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
