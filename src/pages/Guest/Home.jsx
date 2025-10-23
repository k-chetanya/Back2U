import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ user }) => {
  const stats = [
    { number: '1,234+', label: 'Items Recovered' },
    { number: '500+', label: 'Happy Users' },
    { number: '95%', label: 'Success Rate' },
    { number: '24/7', label: 'Active Support' }
  ];

  const features = [
    {
      icon: '🏷️',
      title: 'Report Lost Items',
      description: 'Easily report your lost items with detailed descriptions and photos.'
    },
    {
      icon: '🔍',
      title: 'Search Found Items',
      description: 'Browse through items found by others in your community.'
    },
    {
      icon: '📱',
      title: 'Real-time Notifications',
      description: 'Get instant updates when your item is found or matched.'
    },
    {
      icon: '👥',
      title: 'Community Powered',
      description: 'Join a trusted community helping each other recover lost belongings.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Lost Something? <span className="highlight">We Can Help</span>
            </h1>
            <p className="hero-description">
              Our community-powered platform helps you reunite with your lost belongings. 
              Report lost items, browse found items, and join thousands of successful recoveries.
            </p>
            <div className="hero-actions">
              {!user ? (
                <>
                  <Link to="/register" className="btn btn-primary">Get Started</Link>
                  <Link to="/lost" className="btn btn-secondary">Browse Lost Items</Link>
                </>
              ) : (
                <>
                  <Link to="/report" className="btn btn-primary">Report Item</Link>
                  <Link to="/dashboard" className="btn btn-secondary">View Dashboard</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Lost Item?</h2>
            <p>Join our community today and increase your chances of recovery.</p>
            {!user ? (
              <Link to="/register" className="btn btn-primary btn-large">Sign Up Free</Link>
            ) : (
              <Link to="/report" className="btn btn-primary btn-large">Report an Item</Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;