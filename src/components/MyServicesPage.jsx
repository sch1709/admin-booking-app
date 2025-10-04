import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const MyServicesPage = () => {
  const [availableServices, setAvailableServices] = useState([]);
  const [myServices, setMyServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      
      if (!token || token === 'null') {
        throw new Error('No valid authentication token found');
      }
      
      const allServicesResponse = await fetch('/api/services', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const myServicesResponse = await fetch('/api/my-services', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      // Check if responses are ok
      if (!allServicesResponse.ok) {
        console.error('All services request failed:', allServicesResponse.status, allServicesResponse.statusText);
        throw new Error(`Failed to fetch services: ${allServicesResponse.status}`);
      }
      
      if (!myServicesResponse.ok) {
        console.error('My services request failed:', myServicesResponse.status, myServicesResponse.statusText);
        throw new Error(`Failed to fetch my services: ${myServicesResponse.status}`);
      }

      const allServicesResult = await allServicesResponse.json();
      const myServicesResult = await myServicesResponse.json();
      
      // Extract data from API responses with proper fallbacks
      const allServices = Array.isArray(allServicesResult.data) ? allServicesResult.data : 
                         Array.isArray(allServicesResult) ? allServicesResult : [];
      
      const myServicesData = Array.isArray(myServicesResult.data) ? myServicesResult.data : 
                            Array.isArray(myServicesResult) ? myServicesResult : [];
      
      // Create a set of my service IDs for quick lookup
      const myServiceIds = new Set(myServicesData.map(service => service.service_id));
      
      const filteredAvailableServices = allServices.filter(service => !myServiceIds.has(service.id));
      
      setMyServices(myServicesData);
      setAvailableServices(filteredAvailableServices);
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddService = async (service) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/my-services', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ service_id: service.id }),
      });

      if (response.ok) {
        // Move service from available to my services
        setAvailableServices(prev => prev.filter(s => s.id !== service.id));
        setMyServices(prev => [...prev, { ...service, service_id: service.id }]);
      }
    } catch (error) {
      console.error('Error adding service:', error);
    }
  };

  const handleRemoveService = async (service) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/my-services/${service.service_id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        // Move service from my services to available
        setMyServices(prev => prev.filter(s => s.service_id !== service.service_id));
        setAvailableServices(prev => [...prev, {
          id: service.service_id,
          name: service.name,
          price: service.price,
          description: service.description
        }]);
      }
    } catch (error) {
      console.error('Error removing service:', error);
    }
  };

  const onDragEnd = (result) => {
    const { destination, source } = result;

    if (!destination) {
      return;
    }

    // Handle dragging from Available Services to My Services
    if (source.droppableId === 'availableServices' && destination.droppableId === 'myServices') {
      const draggedService = availableServices[source.index];
      handleAddService(draggedService);
    }
    
    // We don't allow reordering within My Services or other drag operations
  };

  if (loading) {
    return <div className="loading-spinner">Loading services...</div>;
  }

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <h1>My Services</h1>
        <p>Manage your service offerings by selecting from available services and reordering your selected services</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="services-container">
          <div className="services-column">
            <h2>Available Services</h2>
            <Droppable droppableId="availableServices">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`services-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                >
                  {availableServices.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                      No available services found
                    </div>
                  ) : (
                    availableServices.map((service, index) => (
                      <Draggable
                        key={service.id}
                        draggableId={service.id.toString()}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`service-item ${snapshot.isDragging ? 'dragging' : ''}`}
                            style={{
                              ...provided.draggableProps.style,
                              zIndex: snapshot.isDragging ? 9999 : 'auto'
                            }}
                          >
                            <div className="service-info">
                              <span className="service-name">{service.name}</span>
                              <span className="service-price">${service.price}</span>
                            </div>
                            <div className="service-description">{service.description}</div>
                          </div>
                        )}
                      </Draggable>
                    ))
                  )}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>

          <div className="services-column">
            <h2>My Services</h2>
            <Droppable droppableId="myServices">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`services-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                >
                  {myServices.map((service, index) => (
                    <div
                      key={service.service_id}
                      className="service-item selected"
                    >
                      <div className="service-content">
                        <div className="service-info">
                          <span className="service-name">{service.name}</span>
                          <span className="service-price">${service.price}</span>
                        </div>
                        <div className="service-description">{service.description}</div>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveService(service);
                        }}
                        title="Remove service"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        </div>
      </DragDropContext>
    </div>
  );
};

export default MyServicesPage;
