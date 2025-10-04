import { useState, useEffect } from 'react';
import { orderAPI } from '../helpers/api';
import { formatDate, formatCurrency } from '../helpers/utils';
import { isReadOnly } from '../helpers/auth';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const readOnly = isReadOnly();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      console.log('Fetching orders from API...');
      const result = await orderAPI.getAll();
      console.log('Orders API result:', result);
      if (result.success) {
        console.log('Orders data:', result.data);
        setOrders(result.data || []);
      } else {
        console.error('Error fetching orders:', result.error);
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        const result = await orderAPI.delete(id);
        if (result.success) {
          setOrders(orders.filter(order => order.id !== id));
        } else {
          alert('Error deleting order: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Error deleting order');
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: '#f39c12',
      confirmed: '#3498db',
      completed: '#27ae60',
      cancelled: '#e74c3c'
    };
    
    const color = statusColors[status?.toLowerCase()] || '#95a5a6';
    
    return (
      <span 
        style={{
          background: color,
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}
      >
        {status || 'Unknown'}
      </span>
    );
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Orders Management</h1>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Barber</th>
              <th>Services</th>
              <th>Date</th>
              <th>Time</th>
              <th>Total Price</th>
              <th>Status</th>
              {!readOnly && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={readOnly ? "7" : "8"} style={{ textAlign: 'center', padding: '20px' }}>
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <div>
                      <strong>{order.customer_name || 'N/A'}</strong>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        {order.customer_email || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td>{order.barber_name || order.barber || 'N/A'}</td>
                  <td>
                    <div style={{ maxWidth: '150px' }}>
                      {Array.isArray(order.services) 
                        ? order.services.map(service => service.name || service).join(', ')
                        : order.services || 'N/A'
                      }
                    </div>
                  </td>
                  <td>
                    {order.booking_date || 'N/A'}
                  </td>
                  <td>
                    {order.booking_time || 'N/A'}
                  </td>
                  <td>
                    {order.total_price ? formatCurrency(order.total_price) : 'N/A'}
                  </td>
                  <td>
                    {getStatusBadge(order.status)}
                  </td>
                  {!readOnly && (
                    <td>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="btn btn-danger btn-action"
                      >
                        Remove
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
