import { useState, useEffect } from 'react';
import { customerAPI } from '../helpers/api';
import { validateRequired, validateEmail, validatePhone } from '../helpers/utils';
import { isReadOnly } from '../helpers/auth';
import Modal from './Modal';

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const readOnly = isReadOnly();

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const result = await customerAPI.getAll();
      if (result.success) {
        setCustomers(result.data);
      } else {
        console.error('Error fetching customers:', result.error);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        const result = await customerAPI.delete(id);
        if (result.success) {
          setCustomers(customers.filter(customer => customer.id !== id));
        } else {
          alert('Error deleting customer: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting customer:', error);
        alert('Error deleting customer');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = {};
    if (!validateRequired(formData.name)) newErrors.name = 'Name is required';
    if (!validateRequired(formData.email)) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Valid email is required';
    if (!validateRequired(formData.phone)) newErrors.phone = 'Phone is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Valid phone number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const customerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      };

      let result;
      if (editingCustomer) {
        result = await customerAPI.update(editingCustomer.id, customerData);
      } else {
        result = await customerAPI.create(customerData);
      }

      if (result.success) {
        await fetchCustomers(); // Refresh the list
        handleCloseModal();
      } else {
        alert('Error saving customer: ' + result.error);
      }
    } catch (error) {
      console.error('Error saving customer:', error);
      alert('Error saving customer');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCustomer(null);
    setFormData({ name: '', email: '', phone: '' });
    setErrors({});
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone
    });
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditingCustomer(null);
    setFormData({ name: '', email: '', phone: '' });
    setShowModal(true);
  };

  if (loading) {
    return <div className="loading">Loading customers...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Customers Management</h1>
        {!readOnly && (
          <button onClick={handleAdd} className="add-btn">
            + Add Customer
          </button>
        )}
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              {!readOnly && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={readOnly ? "3" : "4"} style={{ textAlign: 'center', padding: '24px', color: '#6b7280' }}>
                  No customers found
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  {!readOnly && (
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEdit(customer)}
                          className="action-btn edit"
                          title="Edit customer"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(customer.id)}
                          className="action-btn delete"
                          title="Delete customer"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal onClose={handleCloseModal}>
          <h3>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter customer name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email address"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="modal-buttons">
              <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingCustomer ? 'Update Customer' : 'Create Customer'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default CustomersPage;
