import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { convertToBDT } from '../config/currencyConfig';
import './AdminPage.css';

const AdminPage = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check if user is admin
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
  }, [user, navigate]);

  // Fetch all orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        console.log('Fetching orders with token:', token?.substring(0, 20) + '...');
        const response = await axios.get('/api/orders/all', {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Orders fetched successfully:', response.data);
        setOrders(response.data);
        setError('');
      } catch (err) {
        const errorMessage = err.response?.data?.error || err.message;
        console.error('Error fetching orders:', errorMessage);
        setError('Failed to load orders: ' + errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    }
  }, [token]);

  const handleUpdateStatus = async (orderId, status) => {
    try {
      const response = await axios.put(
        `/api/orders/${orderId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Update the orders list
      setOrders(orders.map(order => 
        order._id === orderId ? response.data : order
      ));
      
      setSuccess(`Order status updated to "${status}"`);
      setSelectedOrder(null);
      setNewStatus('');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update order: ' + (err.response?.data?.error || err.message));
      console.error('Error updating order:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ff9800';
      case 'confirmed':
        return '#2196f3';
      case 'shipped':
        return '#9c27b0';
      case 'delivered':
        return '#4caf50';
      case 'cancelled':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  };

  if (loading) {
    return <div className="admin-page"><p>Loading orders...</p></div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>📊 Admin Dashboard</h1>
        <p>Welcome, {user?.name}</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="orders-section">
        <div className="orders-section-header">
          <h2>All Orders ({orders.length})</h2>
          <button 
            className="btn btn-refresh"
            onClick={() => {
              setLoading(true);
              // Re-fetch orders
              const fetchOrders = async () => {
                try {
                  const response = await axios.get('/api/orders/all', {
                    headers: { Authorization: `Bearer ${token}` }
                  });
                  setOrders(response.data);
                  setError('');
                } catch (err) {
                  const errorMessage = err.response?.data?.error || err.message;
                  setError('Failed to load orders: ' + errorMessage);
                } finally {
                  setLoading(false);
                }
              };
              fetchOrders();
            }}
          >
            🔄 Refresh
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="no-orders">No orders found</p>
        ) : (
          <div className="orders-grid">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order._id.substring(0, 8)}</h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.toUpperCase()}
                  </div>
                </div>

                <div className="order-info">
                  <p><strong>Customer:</strong> {order.userId?.name || 'Unknown'}</p>
                  <p><strong>Email:</strong> {order.userId?.email || 'N/A'}</p>
                  <p><strong>Total:</strong> ৳{convertToBDT(order.totalAmount)}</p>
                </div>

                <div className="order-items">
                  <strong>Items ({order.items.length}):</strong>
                  <ul>
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.name} x {item.quantity} @ ৳{convertToBDT(item.price)}
                      </li>
                    ))}
                  </ul>
                </div>

                {order.shippingAddress && (
                  <div className="shipping-info">
                    <strong>Shipping Address:</strong>
                    <p>
                      {order.shippingAddress.street}, {order.shippingAddress.city},<br />
                      {order.shippingAddress.state} {order.shippingAddress.zipCode}
                    </p>
                  </div>
                )}

                <div className="status-update">
                  <label htmlFor={`status-${order._id}`}>Update Status:</label>
                  <select
                    id={`status-${order._id}`}
                    value={selectedOrder === order._id ? newStatus : order.status}
                    onChange={(e) => {
                      setSelectedOrder(order._id);
                      setNewStatus(e.target.value);
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  {selectedOrder === order._id && newStatus !== order.status && (
                    <div className="action-buttons">
                      <button
                        className="btn btn-update"
                        onClick={() => handleUpdateStatus(order._id, newStatus)}
                      >
                        Update Status
                      </button>
                      <button
                        className="btn btn-cancel"
                        onClick={() => {
                          setSelectedOrder(null);
                          setNewStatus('');
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
