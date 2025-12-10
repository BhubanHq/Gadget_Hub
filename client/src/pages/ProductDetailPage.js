import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { convertToBDT } from '../config/currencyConfig';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      await axios.post('/api/cart', { productId: id, quantity }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Added to cart!');
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  if (loading) return <div className="product-detail"><p>Loading...</p></div>;
  if (error) return <div className="product-detail"><p>Error: {error}</p></div>;
  if (!product) return <div className="product-detail"><p>Product not found</p></div>;

  return (
    <div className="product-detail">
      <div className="detail-container">
        <div className="product-image-large">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info-large">
          <h1>{product.name}</h1>
          <p className="category">{product.category}</p>
          <div className="rating">
            <span className="stars">⭐ {product.rating}</span>
            <span className="reviews">({product.reviews} reviews)</span>
          </div>
          <p className="description">{product.description}</p>
          <p className="price">৳{convertToBDT(product.price)}</p>
          <p className="stock">
            {product.stock > 0 ? `✓ ${product.stock} in stock` : '✗ Out of stock'}
          </p>
          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
