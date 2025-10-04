import { Routes, Route, Navigate } from 'react-router-dom';
import { canAccessUsers } from '../helpers/auth';
import Sidebar from './Sidebar';
import MainPage from './MainPage';
import ServicesPage from './ServicesPage';
import MyServicesPage from './MyServicesPage';
import UsersPage from './UsersPage';
import OrdersPage from './OrdersPage';
import CustomersPage from './CustomersPage';

const Dashboard = () => {
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route index element={<MainPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="my-services" element={<MyServicesPage />} />
          <Route 
            path="users" 
            element={canAccessUsers() ? <UsersPage /> : <Navigate to="/dashboard" replace />} 
          />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="customers" element={<CustomersPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
