import { useState, useEffect } from 'react';
import { userAPI, serviceAPI, orderAPI, customerAPI } from '../helpers/api';
import { canAccessUsers } from '../helpers/auth';

const MainPage = () => {
  const [stats, setStats] = useState({
    users: 0,
    services: 0,
    orders: 0,
    customers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const promises = [
          serviceAPI.getAll(),
          orderAPI.getAll(),
          customerAPI.getAll()
        ];
        
        // Only fetch users if user has access
        if (canAccessUsers()) {
          promises.unshift(userAPI.getAll());
        }

        const results = await Promise.all(promises);
        
        let statsUpdate = {};
        
        if (canAccessUsers()) {
          const [usersRes, servicesRes, ordersRes, customersRes] = results;
          statsUpdate = {
            users: usersRes.success ? usersRes.data.length : 0,
            services: servicesRes.success ? servicesRes.data.length : 0,
            orders: ordersRes.success ? ordersRes.data.length : 0,
            customers: customersRes.success ? customersRes.data.length : 0
          };
        } else {
          const [servicesRes, ordersRes, customersRes] = results;
          statsUpdate = {
            users: 0,
            services: servicesRes.success ? servicesRes.data.length : 0,
            orders: ordersRes.success ? ordersRes.data.length : 0,
            customers: customersRes.success ? customersRes.data.length : 0
          };
        }

        setStats(statsUpdate);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard Overview</h1>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        <div className="table-container" style={{ padding: '30px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '10px', color: '#3498db' }}>Total Services</h3>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2c3e50' }}>
            {stats.services}
          </div>
        </div>

        {canAccessUsers() && (
          <div className="table-container" style={{ padding: '30px', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '10px', color: '#27ae60' }}>Total Users</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2c3e50' }}>
              {stats.users}
            </div>
          </div>
        )}

        <div className="table-container" style={{ padding: '30px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '10px', color: '#e74c3c' }}>Total Orders</h3>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2c3e50' }}>
            {stats.orders}
          </div>
        </div>

        <div className="table-container" style={{ padding: '30px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '10px', color: '#f39c12' }}>Total Customers</h3>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2c3e50' }}>
            {stats.customers}
          </div>
        </div>
      </div>

      <div className="table-container" style={{ padding: '30px' }}>
        <h2 style={{ marginBottom: '20px' }}>Quick Navigation</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '15px' 
        }}>
          <a 
            href="/dashboard/services" 
            className="btn btn-primary" 
            style={{ 
              padding: '20px', 
              textDecoration: 'none', 
              textAlign: 'center',
              display: 'block'
            }}
          >
            💇‍♀️ Manage Services
          </a>
          {canAccessUsers() && (
            <a 
              href="/dashboard/users" 
              className="btn btn-success" 
              style={{ 
                padding: '20px', 
                textDecoration: 'none', 
                textAlign: 'center',
                display: 'block'
              }}
            >
              👥 Manage Users
            </a>
          )}
          <a 
            href="/dashboard/orders" 
            className="btn btn-danger" 
            style={{ 
              padding: '20px', 
              textDecoration: 'none', 
              textAlign: 'center',
              display: 'block'
            }}
          >
            📋 Manage Orders
          </a>
          <a 
            href="/dashboard/customers" 
            className="btn btn-primary" 
            style={{ 
              padding: '20px', 
              textDecoration: 'none', 
              textAlign: 'center',
              backgroundColor: '#f39c12',
              display: 'block'
            }}
          >
            👤 Manage Customers
          </a>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
