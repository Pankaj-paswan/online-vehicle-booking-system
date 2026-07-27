import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="badge badge-active">Now booking smarter</p>
          <h1>Drive your next journey with confidence.</h1>
          <p>
            Reserve premium cars, stylish bikes, and spacious vans in minutes with a secure,
            transparent booking experience designed for daily commutes, weekend escapes, and business travel.
          </p>
          <div className="hero-buttons">
            <Link to="/vehicles" className="btn btn-primary">Browse Fleet</Link>
            <Link to="/register" className="btn btn-secondary">Create Account</Link>
          </div>
          <div className="hero-highlights">
            <span>⚡ Instant booking</span>
            <span>🚗 Flexible fleet</span>
            <span>🛡️ Secure access</span>
            <span>📍 Anywhere, anytime</span>
          </div>
        </div>

        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
            alt="Luxury car on a scenic road"
          />
          <div className="hero-media-card">
            <h3>Fast, modern, effortless</h3>
            <p>Choose your ride, set your dates, and confirm everything in minutes with live updates.</p>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <div className="glass-card">
          <h3>Live booking updates</h3>
          <p>Receive instant notifications on approvals, status changes, and vehicle availability.</p>
        </div>
        <div className="glass-card">
          <h3>Trusted and secure</h3>
          <p>Your account and booking data stay protected with a smooth and dependable experience.</p>
        </div>
        <div className="glass-card">
          <h3>Choose your perfect ride</h3>
          <p>From compact city cars to roomy family vans, every trip starts with the right vehicle.</p>
        </div>
      </section>

      <section className="workflow-section glass-card">
        <div className="workflow-text">
          <p className="section-label">How it works</p>
          <h2>From agency fleet to your doorstep</h2>
          <p>
            Our agency manages a wide selection of vehicles, keeps availability updated in real time,
            and ensures every booking is approved smoothly before the vehicle is handed over to the user.
          </p>
          <ul>
            <li>Users browse available vehicles and choose the right fit</li>
            <li>Bookings are requested with trip dates and vehicle preferences</li>
            <li>Admins review and approve requests while maintaining fleet control</li>
            <li>Users receive updates and enjoy a reliable pickup experience</li>
          </ul>
        </div>
      </section>

      <section className="about-section">
        <div className="glass-card about-card">
          <p className="section-label">About our platform</p>
          <h2>Built for modern mobility and effortless travel</h2>
          <p>
            This vehicle booking website is designed to simplify transportation for individuals,
            businesses, and organizations. It combines a modern interface, secure authentication,
            and a smart booking workflow to make vehicle access faster, safer, and more organized.
          </p>
          <p>
            Whether you need a car for daily travel, a bike for quick rides, or a truck for heavy-duty work,
            our platform helps connect users with the right vehicle from a well-managed agency fleet.
          </p>
        </div>
      </section>

      <section className="glass-card info-banner">
        <h2>Why travelers choose our platform</h2>
        <p>
          Whether you need a quick city ride, a campus transfer, or a full-day getaway, our curated fleet makes
          every trip more comfortable, efficient, and enjoyable.
        </p>
      </section>
    </div>
  );
};

export default Home;
