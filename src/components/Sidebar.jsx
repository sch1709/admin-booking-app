import { Link, useLocation } from 'react-router-dom';
import { logout, getUser, canAccessUsers } from '../helpers/auth';

const Sidebar = () => {
  const location = useLocation();
  const user = getUser();

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <div className="sidebar">
      <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #34495e', paddingBottom: '15px' }}>
        Admin Panel
      </h2>
      
      {user && (
        <div style={{ 
          marginBottom: '20px', 
          padding: '15px', 
          backgroundColor: '#34495e', 
          borderRadius: '8px',
          fontSize: '14px'
        }}>
          <p><strong>{user.first_name} {user.last_name}</strong></p>
          <p style={{ color: '#bdc3c7' }}>{user.email}</p>
          <p style={{ 
            color: '#f39c12', 
            textTransform: 'capitalize',
            marginTop: '5px'
          }}>
            {user.role}
          </p>
        </div>
      )}
      
      <nav>
        <Link 
          to="/dashboard" 
          className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
        >
          📊 Dashboard
        </Link>
        
        <Link 
          to="/dashboard/services" 
          className={`nav-item ${isActive('/services') ? 'active' : ''}`}
        >
          💇‍♀️ Services
        </Link>
        
        <Link 
          to="/dashboard/my-services" 
          className={`nav-item ${isActive('/my-services') ? 'active' : ''}`}
        >
          ⭐ My Services
        </Link>
        
        {canAccessUsers() && (
          <Link 
            to="/dashboard/users" 
            className={`nav-item ${isActive('/users') ? 'active' : ''}`}
          >
            👥 Users
          </Link>
        )}
        
        <Link 
          to="/dashboard/orders" 
          className={`nav-item ${isActive('/orders') ? 'active' : ''}`}
        >
          📋 Orders
        </Link>
        
        <Link 
          to="/dashboard/customers" 
          className={`nav-item ${isActive('/customers') ? 'active' : ''}`}
        >
          👤 Customers
        </Link>
      </nav>

      <div style={{ marginTop: '50px', borderTop: '1px solid #34495e', paddingTop: '20px' }}>
        <button 
          onClick={handleLogout}
          className="nav-item"
          style={{ 
            background: 'none', 
            border: 'none', 
            width: '100%', 
            textAlign: 'left',
            cursor: 'pointer',
            color: 'white'
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
