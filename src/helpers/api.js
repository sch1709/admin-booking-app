import axios from 'axios';
import { getToken } from './auth';

// Use environment variable for production, fallback to proxy for development
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('API Request:', {
    url: config.url,
    method: config.method,
    hasToken: !!token,
    token: token ? token.substring(0, 20) + '...' : 'none'
  });
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', {
      url: response.config.url,
      status: response.status,
      data: response.data
    });
    return response;
  },
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    return Promise.reject(error);
  }
);

// Generic API functions
export const fetchData = async (endpoint) => {
  try {
    const response = await api.get(endpoint);
    const responseData = response.data;
    
    // Handle different response formats
    if (responseData.success !== undefined) {
      // New format: { success: true, data: ... }
      return { success: responseData.success, data: responseData.data };
    } else {
      // Old format: direct data array
      return { success: true, data: responseData };
    }
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return { success: false, error: error.response?.data?.error || error.message };
  }
};

export const createData = async (endpoint, data) => {
  try {
    const response = await api.post(endpoint, data);
    const responseData = response.data;
    
    // Handle different response formats
    if (responseData.success !== undefined) {
      return { success: responseData.success, data: responseData.data };
    } else {
      return { success: true, data: responseData };
    }
  } catch (error) {
    console.error(`Error creating data at ${endpoint}:`, error);
    return { success: false, error: error.response?.data?.error || error.message };
  }
};

export const updateData = async (endpoint, id, data) => {
  try {
    const response = await api.put(`${endpoint}/${id}`, data);
    const responseData = response.data;
    
    // Handle different response formats
    if (responseData.success !== undefined) {
      return { success: responseData.success, data: responseData.data };
    } else {
      return { success: true, data: responseData };
    }
  } catch (error) {
    console.error(`Error updating data at ${endpoint}/${id}:`, error);
    return { success: false, error: error.response?.data?.error || error.message };
  }
};

export const deleteData = async (endpoint, id) => {
  try {
    const response = await api.delete(`${endpoint}/${id}`);
    const responseData = response.data;
    
    // Handle different response formats
    if (responseData.success !== undefined) {
      return { success: responseData.success, data: responseData.data };
    } else {
      return { success: true, data: responseData };
    }
  } catch (error) {
    console.error(`Error deleting data at ${endpoint}/${id}:`, error);
    return { success: false, error: error.response?.data?.error || error.message };
  }
};

// Specific API functions for each entity
export const userAPI = {
  getAll: () => fetchData('/users'),
  getById: (id) => fetchData(`/users/${id}`),
  create: (userData) => createData('/users', userData),
  update: (id, userData) => updateData('/users', id, userData),
  delete: (id) => deleteData('/users', id),
};

export const serviceAPI = {
  getAll: () => fetchData('/services'),
  getById: (id) => fetchData(`/services/${id}`),
  create: (serviceData) => createData('/services', serviceData),
  update: (id, serviceData) => updateData('/services', id, serviceData),
  delete: (id) => deleteData('/services', id),
};

export const orderAPI = {
  getAll: () => fetchData('/orders'),
  getById: (id) => fetchData(`/orders/${id}`),
  create: (orderData) => createData('/orders', orderData),
  update: (id, orderData) => updateData('/orders', id, orderData),
  delete: (id) => deleteData('/orders', id),
};

export const customerAPI = {
  getAll: () => fetchData('/customers'),
  getById: (id) => fetchData(`/customers/${id}`),
  create: (customerData) => createData('/customers', customerData),
  update: (id, customerData) => updateData('/customers', id, customerData),
  delete: (id) => deleteData('/customers', id),
};

export const myServicesAPI = {
  getAll: () => fetchData('/my-services'),
  add: (serviceId) => createData('/my-services', { service_id: serviceId }),
  remove: (serviceId) => deleteData('/my-services', serviceId),
};
