import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = ({ user, items }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const userItems = useMemo(() => 
    items.filter(item => item.userId === user.id),
    [items, user.id]
  );

  const stats = useMemo(() => {
    const userItems = items.filter(item => item.userId === user.id);
    return {
      total: userItems.length,
      lost: userItems.filter(item => item.type === 'lost').length,
      found: userItems.filter(item => item.type === 'found').length,
      active: userItems.filter(item => item.status === 'active').length,
      resolved: userItems.filter(item => item.status === 'found' || item.status === 'returned').length
    };
  }, [items, user.id]);

  const recentItems = userItems.slice(0, 5);

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user.name}!</h1>
          <p>Here's your lost and found activity overview</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Items</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏷️</div>
            <div className="stat-info">
              <div className="stat-number">{stats.lost}</div>
              <div className="stat-label">Lost Items</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔍</div>
            <div className="stat-info">
              <div className="stat-number">{stats.found}</div>
              <div className="stat-label">Found Items</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <div className="stat-number">{stats.resolved}</div>
              <div className="stat-label">Resolved</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <Link to="/report" className="action-btn">
              <span className="action-icon">➕</span>
              Report New Item
            </Link>
            <Link to="/lost" className="action-btn">
              <span className="action-icon">🏷️</span>
              Browse Lost Items
            </Link>
            <Link to="/found" className="action-btn">
              <span className="action-icon">🔍</span>
              Browse Found Items
            </Link>
          </div>
        </div>

        {/* Recent Items */}
        <div className="recent-items">
          <h2>Your Recent Items</h2>
          {recentItems.length > 0 ? (
            <div className="items-list">
              {recentItems.map(item => (
                <div key={item.id} className="item-card">
                  <div className="item-header">
                    <span className={`item-type ${item.type}`}>
                      {item.type === 'lost' ? '🏷️ Lost' : '🔍 Found'}
                    </span>
                    <span className={`item-status ${item.status}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-footer">
                    <span className="item-date">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                    <Link to={`/item/${item.id}`} className="view-details">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No items reported yet</h3>
              <p>Start by reporting your first lost or found item</p>
              <Link to="/report" className="btn btn-primary">Report Item</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;