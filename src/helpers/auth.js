import axios from 'axios';

// Use environment variable for production, fallback to proxy for development
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Authentication helper functions
export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password
    });

    if (response.data.success) {
      const { token, user } = response.data.data;
      
      // Store authentication data
      localStorage.setItem('adminToken', token);
      localStorage.setItem('adminUser', JSON.stringify(user));
      
      return { success: true, token, user };
    } else {
      return { success: false, message: response.data.error || 'Login failed' };
    }
  } catch (error) {
    console.error('Login error:', error);
    const message = error.response?.data?.error || error.message || 'Login failed';
    return { success: false, message };
  }
};

export const logout = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
};

export const isAuthenticated = () => {
  const token = localStorage.getItem('adminToken');
  const user = localStorage.getItem('adminUser');
  
  if (!token || !user) {
    return false;
  }

  try {
    const userData = JSON.parse(user);
    // Check if user has admin, staff, or superuser role
    return userData.role === 'admin' || userData.role === 'staff' || userData.role === 'superuser';
  } catch (error) {
    console.error('Error parsing user data:', error);
    return false;
  }
};

export const getUser = () => {
  const user = localStorage.getItem('adminUser');
  return user ? JSON.parse(user) : null;
};

export const getToken = () => {
  return localStorage.getItem('adminToken');
};

// Check if user is admin
export const isAdmin = () => {
  const user = getUser();
  return user?.role === 'admin';
};

// Check if user is staff or admin
export const isStaff = () => {
  const user = getUser();
  return user?.role === 'admin' || user?.role === 'staff';
};

// Check if user is superuser (can see all orders)
export const isSuperuser = () => {
  const user = getUser();
  return user?.role === 'superuser';
};

// Check if user has read-only permissions (staff role)
export const isReadOnly = () => {
  const user = getUser();
  return user?.role === 'staff';
};

// Check if user can see users table (admin or superuser only)
export const canAccessUsers = () => {
  const user = getUser();
  return user?.role === 'admin' || user?.role === 'superuser';
};

// Get current user ID
export const getCurrentUserId = () => {
  const user = getUser();
  return user?.id;
};
