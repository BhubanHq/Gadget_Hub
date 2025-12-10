import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { convertToBDT } from '../config/currencyConfig';
import './CartPage.css';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchCart = async () => {
      try {
        const response = await axios.get('/api/cart', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCart(response.data);
      } catch (err) {
        console.error('Error fetching cart:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [token, isAuthenticated]);

  const handleRemoveItem = async (productId) => {
    try {
      const response = await axios.delete(`/api/cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(response.data);
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const response = await axios.put(`/api/cart/${productId}`, { quantity }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(response.data);
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  const handleCheckout = async () => {
    try {
      const totalAmount = cart.items.reduce((total, item) => {
        return total + (item.productId.price * item.quantity);
      }, 0);

      await axios.post('/api/orders', {
        items: cart.items.map(item => ({
          productId: item.productId._id,
          name: item.productId.name,
          price: item.productId.price,
          quantity: item.quantity
        })),
        totalAmount,
        shippingAddress: {}
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      await axios.delete('/api/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setCart(null);
      alert('Order placed successfully!');
    } catch (err) {
      console.error('Error creating order:', err);
    }
  };

  if (!isAuthenticated) {
    return <div className="cart-page"><p>Please login to view your cart</p></div>;
  }

  if (loading) return <div className="cart-page"><p>Loading...</p></div>;

  if (!cart || cart.items.length === 0) {
    return <div className="cart-page"><p>Your cart is empty</p></div>;
  }

  const totalAmount = cart.items.reduce((total, item) => {
    return total + (item.productId.price * item.quantity);
  }, 0);

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId._id} className="cart-item">
              <img src={item.productId.image} alt={item.productId.name} />
              <div className="item-details">
                <h3>{item.productId.name}</h3>
                <p>৳{convertToBDT(item.productId.price)}</p>
              </div>
              <div className="item-quantity">
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)}>−</button>
                <input type="number" value={item.quantity} readOnly />
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)}>+</button>
              </div>
              <p className="item-total">৳{convertToBDT(item.productId.price * item.quantity)}</p>
              <button
                className="remove-btn"
                onClick={() => handleRemoveItem(item.productId._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>৳{convertToBDT(totalAmount)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>$0.00</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
