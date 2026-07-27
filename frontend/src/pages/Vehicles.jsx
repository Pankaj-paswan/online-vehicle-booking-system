import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';

const sampleVehicles = [
  {
    _id: 'sample-car-1',
    name: 'City Cruiser',
    type: 'Car',
    model: 'Honda Civic',
    year: 2023,
    color: 'Blue',
    pricePerDay: 55,
    features: ['AC', 'GPS', 'Auto Transmission'],
    images: ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80']
  },
  {
    _id: 'sample-bike-1',
    name: 'Metro Glide',
    type: 'Bike',
    model: 'Yamaha R15',
    year: 2022,
    color: 'Red',
    pricePerDay: 20,
    features: ['Fuel Efficient', 'Easy Parking', 'Helmet Included'],
    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80']
  },
  {
    _id: 'sample-van-1',
    name: 'Family Shuttle',
    type: 'Van',
    model: 'Toyota Hiace',
    year: 2021,
    color: 'White',
    pricePerDay: 70,
    features: ['Spacious Cabin', 'Luggage Space', 'Air Conditioning'],
    images: ['https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=900&q=80']
  },
  {
    _id: 'sample-suv-1',
    name: 'Peak Explorer',
    type: 'SUV',
    model: 'Toyota Corolla Cross',
    year: 2024,
    color: 'Silver',
    pricePerDay: 72,
    features: ['Premium Comfort', 'Smart Navigation', 'Rear Camera'],
    images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80']
  },
  {
    _id: 'sample-electric-1',
    name: 'Eco Sprint',
    type: 'Car',
    model: 'Tesla Model 3',
    year: 2024,
    color: 'Black',
    pricePerDay: 95,
    features: ['Electric', 'Fast Charging', 'Modern Cabin'],
    images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=80']
  },
  {
    _id: 'sample-van-2',
    name: 'Weekend Voyager',
    type: 'Van',
    model: 'Kia Carnival',
    year: 2022,
    color: 'Gray',
    pricePerDay: 80,
    features: ['Large Cargo', 'Family Friendly', 'Rear AC'],
    images: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80']
  }
];

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data } = await axios.get('/api/vehicles');
        setVehicles(Array.isArray(data) && data.length > 0 ? data : sampleVehicles);
      } catch (error) {
        console.error(error);
        setVehicles(sampleVehicles);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();

    // Socket.io for real-time updates
    const socket = io();
    socket.on('vehicleAdded', (newVehicle) => {
      setVehicles((prev) => [...prev, newVehicle]);
    });
    socket.on('vehicleUpdated', (updatedVehicle) => {
      setVehicles((prev) => prev.map(v => v._id === updatedVehicle._id ? updatedVehicle : v));
    });
    socket.on('vehicleDeleted', (id) => {
      setVehicles((prev) => prev.filter(v => v._id !== id));
    });

    return () => socket.disconnect();
  }, []);

  const filteredVehicles = filterType 
    ? vehicles.filter(v => (v.type || '').toLowerCase() === filterType.toLowerCase())
    : vehicles;
  const visibleVehicles = filteredVehicles.slice(0, visibleCount);

  if (loading) return <div className="loader"></div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Available Vehicles</h2>
        <select 
          className="form-control" 
          style={{ width: '200px' }} 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Car">Cars</option>
          <option value="Bike">Bikes</option>
          <option value="Van">Vans</option>
        </select>
      </div>

      <div className="grid grid-cols-3">
        {visibleVehicles.map(vehicle => (
          <div key={vehicle._id} className="glass-card vehicle-card">
            <div className="vehicle-image-wrap">
              {vehicle.images && vehicle.images.length > 0 ? (
                <img src={vehicle.images[0]} alt={vehicle.name} className="vehicle-image" />
              ) : (
                <div className="vehicle-image-placeholder">No Image</div>
              )}
            </div>
            <div className="vehicle-content">
              <div className="vehicle-tags">
                <span className="chip">{vehicle.type || 'Vehicle'}</span>
                <span className="chip">{vehicle.color || 'Classic'}</span>
              </div>
              <h3>{vehicle.name}</h3>
              <p>{vehicle.model} • {vehicle.year}</p>
              <ul className="vehicle-features">
                {(vehicle.features && vehicle.features.length > 0 ? vehicle.features : ['Comfortable ride', 'Easy booking']).slice(0, 3).map((feature, index) => (
                  <li key={`${vehicle._id}-${index}`}>{feature}</li>
                ))}
              </ul>
              <div className="vehicle-footer">
                <span className="price">${vehicle.pricePerDay}/day</span>
                <div className="vehicle-actions">
                  <Link to={`/vehicles/${vehicle._id}`} className="btn btn-secondary">View Details</Link>
                  <Link to={`/vehicles/${vehicle._id}`} className="btn btn-primary">Book Now</Link>
                </div>
              </div>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)' }}>
                {vehicle.availableCount > 0 ? `${vehicle.availableCount} available` : 'Booked out'}
              </p>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredVehicles.length && (
        <div className="text-center mt-4">
          <button className="btn btn-secondary" onClick={() => setVisibleCount(prev => prev + 3)}>
            Show More Vehicles
          </button>
        </div>
      )}
    </div>
  );
};

export default Vehicles;
