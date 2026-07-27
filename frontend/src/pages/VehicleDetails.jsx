import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const { data } = await axios.get(`/api/vehicles/${id}`);
        setVehicle(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch vehicle details');
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
      setError('End date must be after start date');
      return;
    }

    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    const totalCost = days * vehicle.pricePerDay;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      await axios.post('/api/bookings', {
        vehicleId: vehicle._id,
        startDate,
        endDate,
        totalCost
      }, config);
      setSuccess('Booking submitted successfully! Waiting for admin approval.');
      setError('');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <div className="loader"></div>;
  if (!vehicle) return <div>Vehicle not found</div>;

  return (
    <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
      <div>
        <div style={{ height: '400px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem' }}>
          {vehicle.images && vehicle.images.length > 0 ? (
            <img src={vehicle.images[0]} alt={vehicle.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Image</div>
          )}
        </div>
        <h1>{vehicle.name}</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{vehicle.model} - {vehicle.year}</p>
        
        <h3 className="mt-4">Features</h3>
        <ul style={{ listStylePosition: 'inside', color: 'var(--text-muted)' }}>
          {vehicle.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="glass-card" style={{ position: 'sticky', top: '100px' }}>
          <h3>Book this Vehicle</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>
            ${vehicle.pricePerDay} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ day</span>
          </p>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
            {vehicle.availableCount > 0 ? `${vehicle.availableCount} available now` : 'Currently booked out'}
          </p>
          
          {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}
          {success && <div style={{ color: 'var(--success-color)', marginBottom: '1rem' }}>{success}</div>}

          <form onSubmit={handleBooking}>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input 
                type="date" 
                className="form-control" 
                value={startDate} 
                onChange={(e) => setStartDate(e.target.value)} 
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input 
                type="date" 
                className="form-control" 
                value={endDate} 
                onChange={(e) => setEndDate(e.target.value)} 
                required 
              />
            </div>
            
            {startDate && endDate && (new Date(endDate) >= new Date(startDate)) && (
              <div style={{ margin: '1rem 0', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)' }}>
                Total Cost: <strong>${Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) * vehicle.pricePerDay}</strong>
              </div>
            )}
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={!vehicle.isAvailable}>
              {vehicle.isAvailable ? 'Request Booking' : 'Not Available'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;
