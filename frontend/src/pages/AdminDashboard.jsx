import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { io } from 'socket.io-client';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const { user } = useContext(AuthContext);

  // Vehicle form state
  const [vehicleName, setVehicleName] = useState('');
  const [vehicleType, setVehicleType] = useState('Car');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');

  useEffect(() => {
    fetchData();

    const socket = io();
    socket.on('newBooking', (booking) => {
      setBookings(prev => [booking, ...prev]);
    });
    
    return () => socket.disconnect();
  }, []);

  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const [bookingsRes, vehiclesRes] = await Promise.all([
        axios.get('/api/bookings', config),
        axios.get('/api/vehicles', config)
      ]);
      setBookings(bookingsRes.data);
      setVehicles(vehiclesRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/bookings/${id}/status`, { status }, config);
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const newVehicle = {
        name: vehicleName,
        type: vehicleType,
        model: vehicleModel,
        year: vehicleYear,
        pricePerDay,
        features: [] // simple version for now
      };
      
      const { data } = await axios.post('/api/vehicles', newVehicle, config);
      setVehicles([...vehicles, data]);
      // reset form
      setVehicleName(''); setVehicleModel(''); setVehicleYear(''); setPricePerDay('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className={`btn ${activeTab === 'bookings' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('bookings')}
        >
          Manage Bookings
        </button>
        <button 
          className={`btn ${activeTab === 'vehicles' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('vehicles')}
        >
          Manage Vehicles
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div className="glass-card">
          <h2 className="mb-4">All Bookings</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem' }}>User</th>
                  <th style={{ padding: '1rem' }}>Vehicle</th>
                  <th style={{ padding: '1rem' }}>Dates</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>{booking.user?.name}</td>
                    <td style={{ padding: '1rem' }}>{booking.vehicle?.name}</td>
                    <td style={{ padding: '1rem' }}>
                      {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge badge-${booking.status}`}>{booking.status}</span>
                    </td>
                    <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                      {booking.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatusChange(booking._id, 'approved')} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Approve</button>
                          <button onClick={() => handleStatusChange(booking._id, 'rejected')} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Reject</button>
                        </>
                      )}
                      {booking.status === 'approved' && (
                        <button onClick={() => handleStatusChange(booking._id, 'active')} className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--success-color)', color: 'white', border: 'none' }}>Mark Active</button>
                      )}
                      {booking.status === 'active' && (
                        <button onClick={() => handleStatusChange(booking._id, 'completed')} className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Complete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'vehicles' && (
        <div className="grid" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
          <div className="glass-card">
            <h3>Add New Vehicle</h3>
            <form onSubmit={handleAddVehicle} className="mt-4">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" value={vehicleName} onChange={(e) => setVehicleName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-control" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="Van">Van</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Model</label>
                <input type="text" className="form-control" value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input type="number" className="form-control" value={vehicleYear} onChange={(e) => setVehicleYear(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Price Per Day ($)</label>
                <input type="number" className="form-control" value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Vehicle</button>
            </form>
          </div>

          <div className="glass-card">
            <h3>Vehicle Fleet</h3>
            <div className="grid mt-4">
              {vehicles.map(vehicle => (
                <div key={vehicle._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <h4>{vehicle.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{vehicle.type} | {vehicle.model} ({vehicle.year})</p>
                  </div>
                  <div style={{ fontWeight: 'bold' }}>
                    ${vehicle.pricePerDay}/day
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
