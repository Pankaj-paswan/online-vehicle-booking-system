import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <Link to="/" className="nav-brand">VehicleApp</Link>
      <div className="nav-links">
        <Link to="/" className="btn btn-secondary">Home</Link>
        <Link to="/vehicles" className="btn btn-secondary">Browse Vehicles</Link>
        {user ? (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" className="btn btn-secondary">Admin Dashboard</Link>
            ) : (
              <Link to="/dashboard" className="btn btn-secondary">My Bookings</Link>
            )}
            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
