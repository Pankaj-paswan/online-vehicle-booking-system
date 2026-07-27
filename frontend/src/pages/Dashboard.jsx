import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { io } from 'socket.io-client';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!user?.token) {
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('/api/bookings/my', config);
        setBookings(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching bookings', error);
        setLoading(false);
      }
    };
    fetchBookings();

    const socket = io();
    socket.emit('join', user._id);
    
    socket.on('bookingStatusUpdated', (updatedBooking) => {
      setBookings(prev => prev.map(b => b._id === updatedBooking._id ? { ...b, status: updatedBooking.status } : b));
    });

    return () => socket.disconnect();
  }, [user]);

  if (loading) return <div className="loader"></div>;

  return (
    <div>
      <h2 className="mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="grid">
          {bookings.map(booking => (
            <div key={booking._id} className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '150px', height: '100px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                {booking.vehicle.images && booking.vehicle.images.length > 0 ? (
                   <img src={booking.vehicle.images[0]} alt={booking.vehicle.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                   <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Image</div>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <h3>{booking.vehicle.name}</h3>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
                  {new Date(booking.startDate).toLocaleDateString()} to {new Date(booking.endDate).toLocaleDateString()}
                </p>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span className={`badge badge-${booking.status}`}>{booking.status}</span>
                  <span style={{ fontWeight: 'bold' }}>${booking.totalCost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
