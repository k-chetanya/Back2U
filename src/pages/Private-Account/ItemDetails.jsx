import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaImage, FaMapMarkerAlt, FaCalendar, FaUser, FaPhone, FaArrowLeft } from 'react-icons/fa';

const ItemDetails = ({ items, onMarkAsFound, onMarkAsReturned, user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find(item => item.id === id);

  if (!item) {
    return (
      <div className="container">
        <div className="error-page">
          <h1>Item Not Found</h1>
          <p>The item you're looking for doesn't exist or has been removed.</p>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const isOwner = user && item.userId === user.id;

  const handleMarkAsFound = () => {
    onMarkAsFound(item.id);
  };

  const handleMarkAsReturned = () => {
    onMarkAsReturned(item.id);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = () => {
    switch (item.status) {
      case 'found': return '✅';
      case 'returned': return '🎉';
      default: return item.type === 'lost' ? '🏷️' : '🔍';
    }
  };

  const getStatusText = () => {
    switch (item.status) {
      case 'found': return 'Found';
      case 'returned': return 'Returned to Owner';
      default: return item.type === 'lost' ? 'Still Lost' : 'Not Yet Returned';
    }
  };

  return (
    <div className="item-details-page">
      <div className="container">
        <div className="item-details-container">
          <div className="item-details-header">
            <button onClick={() => navigate(-1)} className="back-btn">
              <FaArrowLeft /> Back
            </button>
            <div className="item-status-badge">
              <span className="status-icon">{getStatusIcon()}</span>
              <span className="status-text">{getStatusText()}</span>
            </div>
          </div>

          <div className="item-details-content">
            <div className="item-main-info">
              {/* Item Image Section */}
              <div className="item-image-section">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="item-image"
                  />
                ) : (
                  <div className="item-image-placeholder">
                    <FaImage className="placeholder-icon" />
                    <span className="placeholder-text">No Image Available</span>
                  </div>
                )}
              </div>

              <h1 className="item-title">{item.title}</h1>
              <p className="item-type">{item.type === 'lost' ? '🏷️ Lost Item' : '🔍 Found Item'}</p>
              
              <div className="item-meta">
                <div className="meta-item">
                  <span className="meta-label">
                    <FaMapMarkerAlt className="meta-icon" />
                    Location:
                  </span>
                  <span className="meta-value">{item.location}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">
                    <FaCalendar className="meta-icon" />
                    Reported:
                  </span>
                  <span className="meta-value">{formatDate(item.date)}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">📦 Category:</span>
                  <span className="meta-value">{item.category}</span>
                </div>
                {item.userName && (
                  <div className="meta-item">
                    <span className="meta-label">
                      <FaUser className="meta-icon" />
                      Reported by:
                    </span>
                    <span className="meta-value">{item.userName}</span>
                  </div>
                )}
                {item.contact && (
                  <div className="meta-item">
                    <span className="meta-label">
                      <FaPhone className="meta-icon" />
                      Contact:
                    </span>
                    <span className="meta-value">{item.contact}</span>
                  </div>
                )}
              </div>

              <div className="item-description-section">
                <h3>Description</h3>
                <p className="item-description">{item.description}</p>
              </div>
            </div>

            <div className="item-actions">
              {isOwner && item.status === 'active' && (
                <div className="owner-actions">
                  <h3>Manage Item</h3>
                  {item.type === 'lost' ? (
                    <button onClick={handleMarkAsFound} className="btn btn-success">
                      ✅ Mark as Found
                    </button>
                  ) : (
                    <button onClick={handleMarkAsReturned} className="btn btn-success">
                      🎉 Mark as Returned
                    </button>
                  )}
                </div>
              )}

              {!isOwner && item.contact && (
                <div className="contact-actions">
                  <h3>Contact Reporter</h3>
                  <p>If this is your item, contact the reporter at:</p>
                  <div className="contact-info">
                    {item.contact}
                  </div>
                </div>
              )}

              <div className="helpful-tips">
                <h3>💡 Tips</h3>
                <ul>
                  {item.type === 'lost' ? (
                    <>
                      <li>Check nearby lost and found offices</li>
                      <li>Contact local authorities if item contains sensitive information</li>
                      <li>Keep checking back for updates</li>
                    </>
                  ) : (
                    <>
                      <li>Ask for identification when returning items</li>
                      <li>Meet in public places for item exchanges</li>
                      <li>Contact authorities for valuable items</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;