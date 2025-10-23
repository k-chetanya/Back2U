import React from 'react';
import { Link } from 'react-router-dom';
import { FaImage, FaMapMarkerAlt, FaCalendar, FaUser } from 'react-icons/fa';

const ItemCard = ({ item, animationDelay }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      personal: '👤',
      electronics: '📱',
      documents: '📄',
      clothing: '👕',
      other: '📦'
    };
    return icons[category] || '📦';
  };

  const getStatusIcon = () => {
    switch (item.status) {
      case 'found': return '✅';
      case 'returned': return '🎉';
      default: return item.type === 'lost' ? '🏷️' : '🔍';
    }
  };

  return (
    <div 
      className={`item-card ${item.type} ${item.status !== 'active' ? 'resolved' : ''}`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Item Image Section */}
      <div className="card-image-container">
        {item.image ? (
          <img 
            src={item.image} 
            alt={item.title}
            className="card-image"
          />
        ) : (
          <div className="card-image-placeholder">
            <FaImage className="placeholder-icon" />
            <span className="placeholder-text">No Image</span>
          </div>
        )}
      </div>

      <div className="card-header">
        <div className="item-type-badge">
          {getStatusIcon()}
          <span className="type-text">
            {item.type === 'lost' ? 'Lost' : 'Found'}
            {item.status !== 'active' && ` • ${item.status}`}
          </span>
        </div>
        <div className="category-badge">
          {getCategoryIcon(item.category)}
          {item.category}
        </div>
      </div>

      <div className="card-content">
        <h3 className="item-title">{item.title}</h3>
        <p className="item-description">{item.description}</p>
        
        <div className="item-details">
          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon" />
            <span className="detail-text">{item.location}</span>
          </div>
          
          <div className="detail-item">
            <FaCalendar className="detail-icon" />
            <span className="detail-text">{formatDate(item.date)}</span>
          </div>

          {item.userName && (
            <div className="detail-item">
              <FaUser className="detail-icon" />
              <span className="detail-text">Reported by {item.userName}</span>
            </div>
          )}
        </div>
      </div>

      <div className="card-actions">
        <Link to={`/item/${item.id}`} className="btn btn-secondary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;