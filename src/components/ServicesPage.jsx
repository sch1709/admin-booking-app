import { useState, useEffect } from 'react';
import { serviceAPI } from '../helpers/api';
import { formatCurrency, validateRequired, validatePrice, validateDuration } from '../helpers/utils';
import { isReadOnly } from '../helpers/auth';
import Modal from './Modal';

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    duration: ''
  });
  const [errors, setErrors] = useState({});
  const readOnly = isReadOnly();

  // Auto-resize textarea function
  const handleTextareaResize = (textarea) => {
    // Reset height to auto to get the actual scroll height
    textarea.style.height = 'auto';
    // Set the height to match the content, minimum 50px
    textarea.style.height = Math.max(50, textarea.scrollHeight) + 'px';
  };

  const handleDescriptionChange = (e) => {
    // Limit to 300 characters
    const value = e.target.value.slice(0, 300);
    setFormData({ ...formData, description: value });
    
    // Auto-resize the textarea
    setTimeout(() => {
      handleTextareaResize(e.target);
    }, 0);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Auto-resize textarea when description changes (for edit mode)
  useEffect(() => {
    if (showModal) {
      setTimeout(() => {
        const textarea = document.querySelector('textarea[placeholder*="description"]');
        if (textarea) {
          handleTextareaResize(textarea);
        }
      }, 100);
    }
  }, [showModal, formData.description]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const result = await serviceAPI.getAll();
      if (result.success) {
        setServices(result.data);
      } else {
        console.error('Error fetching services:', result.error);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        const result = await serviceAPI.delete(id);
        if (result.success) {
          setServices(services.filter(service => service.id !== id));
        } else {
          alert('Error deleting service: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting service:', error);
        alert('Error deleting service');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = {};
    if (!validateRequired(formData.name)) newErrors.name = 'Name is required';
    if (!validateRequired(formData.description)) newErrors.description = 'Description is required';
    if (!validatePrice(formData.price)) newErrors.price = 'Valid price is required';
    if (!validateDuration(formData.duration)) newErrors.duration = 'Valid duration is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const serviceData = {
        name: formData.name,
        price: parseFloat(formData.price),
        description: formData.description,
        duration: parseInt(formData.duration)
      };

      let result;
      if (editingService) {
        result = await serviceAPI.update(editingService.id, serviceData);
      } else {
        result = await serviceAPI.create(serviceData);
      }

      if (result.success) {
        await fetchServices(); // Refresh the list
        handleCloseModal();
      } else {
        alert('Error saving service: ' + result.error);
      }
    } catch (error) {
      console.error('Error saving service:', error);
      alert('Error saving service');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormData({ name: '', price: '', description: '', duration: '' });
    setErrors({});
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      price: service.price.toString(),
      description: service.description,
      duration: service.duration.toString()
    });
    setShowModal(true);
  };

  const handleAdd = () => {
    setEditingService(null);
    setFormData({ name: '', price: '', description: '', duration: '' });
    setShowModal(true);
  };

  if (loading) {
    return <div className="loading">Loading services...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Services Management</h1>
        {!readOnly && (
          <button onClick={handleAdd} className="add-btn">
            + Add Service
          </button>
        )}
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Duration (min)</th>
              <th>Description</th>
              {!readOnly && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan={readOnly ? "4" : "5"} style={{ textAlign: 'center', padding: '24px', color: '#6b7280' }}>
                  No services found
                </td>
              </tr>
            ) : (
              services.map((service) => (
                <tr key={service.id}>
                  <td>{service.name}</td>
                  <td>{formatCurrency(service.price)}</td>
                  <td>{service.duration}</td>
                  <td style={{ maxWidth: '200px' }}>
                    {service.description.length > 50 
                      ? service.description.substring(0, 50) + '...'
                      : service.description
                    }
                  </td>
                  <td>
                    {!readOnly && (
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEdit(service)}
                          className="action-btn edit"
                          title="Edit service"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          className="action-btn delete"
                          title="Delete service"
                        >
                          🗑️
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal onClose={handleCloseModal}>
          <h3>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Service Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter service name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className={errors.price ? 'error' : ''}
              />
              {errors.price && <span className="error-message">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="30"
                className={errors.duration ? 'error' : ''}
              />
              {errors.duration && <span className="error-message">{errors.duration}</span>}
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={handleDescriptionChange}
                placeholder="Enter service description (max 300 characters)"
                className={errors.description ? 'error' : ''}
                maxLength="300"
                style={{ 
                  minHeight: '50px', 
                  height: '50px',
                  resize: 'none', 
                  overflow: 'hidden',
                  lineHeight: '1.5',
                  padding: '10px 16px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  width: '100%',
                  boxSizing: 'border-box'
                }}
              />
              <div style={{ fontSize: '12px', color: '#6b7280', textAlign: 'right', marginTop: '4px' }}>
                {formData.description.length}/300 characters
              </div>
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="modal-buttons">
              <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingService ? 'Update Service' : 'Create Service'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default ServicesPage;
