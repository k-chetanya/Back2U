import React, { useState } from 'react';

const Profile = ({ user }) => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Your Profile</h1>
          <p>Manage your account information and preferences</p>
        </div>

        <div className="profile-content">
          <div className="profile-sidebar">
            <button 
              className={`sidebar-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              👤 Personal Info
            </button>
            <button 
              className={`sidebar-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              🔒 Security
            </button>
            <button 
              className={`sidebar-tab ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              ⚙️ Preferences
            </button>
          </div>

          <div className="profile-main">
            {activeTab === 'profile' && (
              <div className="profile-section">
                <h2>Personal Information</h2>
                <div className="profile-info">
                  <div className="info-item">
                    <label>Full Name</label>
                    <p>{user.name}</p>
                  </div>
                  <div className="info-item">
                    <label>Email Address</label>
                    <p>{user.email}</p>
                  </div>
                  <div className="info-item">
                    <label>Member Since</label>
                    <p>{new Date().toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="profile-section">
                <h2>Security Settings</h2>
                <div className="security-actions">
                  <button className="btn btn-secondary">
                    Change Password
                  </button>
                  <button className="btn btn-secondary">
                    Two-Factor Authentication
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="profile-section">
                <h2>Notification Preferences</h2>
                <div className="preferences">
                  <label className="preference-item">
                    <input type="checkbox" defaultChecked />
                    <span>Email notifications for matches</span>
                  </label>
                  <label className="preference-item">
                    <input type="checkbox" defaultChecked />
                    <span>Weekly summary reports</span>
                  </label>
                  <label className="preference-item">
                    <input type="checkbox" />
                    <span>Community updates</span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;