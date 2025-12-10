import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { convertToBDT } from '../config/currencyConfig';
import './OrdersPage.css';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchOrders = async () => {
      try {
        const response = await axios.get('/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, isAuthenticated]);

  if (!isAuthenticated) {
    return <div className="orders-page"><p>Please login to view orders</p></div>;
  }

  if (loading) return <div className="orders-page"><p>Loading...</p></div>;

  if (orders.length === 0) {
    return <div className="orders-page"><p>No orders yet</p></div>;
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <div className="orders-container">
        {orders.map(order => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <h3>Order #{order._id.slice(-8)}</h3>
              <span className={`status ${order.status}`}>{order.status.toUpperCase()}</span>
            </div>
            <div className="order-info">
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              <p><strong>Total:</strong> ৳{convertToBDT(order.totalAmount)}</p>
              <p><strong>Items:</strong> {order.items.length}</p>
            </div>
            <div className="order-items">
              <h4>Items:</h4>
              {order.items.map(item => (
                <div key={item._id} className="order-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>৳{convertToBDT(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
