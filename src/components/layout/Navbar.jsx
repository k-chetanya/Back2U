import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { 
  FaHome, 
  FaSearchLocation ,
  FaPlusCircle, 
  FaListAlt, 
  FaQuestionCircle, 
  FaInfoCircle, 
  FaEnvelope,
  FaUserCircle,
  FaSignInAlt,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";

const Navbar = ({ user, onLogout, theme, onThemeToggle }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Navigation items that are always visible
  const alwaysVisibleItems = [
    { to: "/", label: "Home", icon: <FaHome /> },
  ];

  // Navigation items only for logged-out users
  const loggedOutItems = [
    { to: "/faq", label: "FAQ", icon: <FaQuestionCircle /> },
    { to: "/about", label: "About", icon: <FaInfoCircle /> },
    { to: "/contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  // Navigation items only for logged-in users
  const loggedInItems = user ? [
    { to: "/lost", label: "Lost Items", icon: <FaListAlt /> },
    { to: "/found", label: "Found Items", icon: <FaListAlt /> },
    { to: "/dashboard", label: "Dashboard", icon: <FaUser /> },
  ] : [];

  return (
    <header className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="nav-brand-container">
            <button 
              className="nav-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
           <Link to="/" className="nav-logo">
  <FaSearchLocation  className="logo-icon" />
  <span className="logo-text">
    <span className="logo-back">Back</span>
    <span className="logo-2u">2U</span>
  </span>
</Link>

          </div>

          <nav className={`nav-menu ${mobileOpen ? 'active' : ''}`}>
            {/* Always visible items */}
            {alwaysVisibleItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}

            {/* Show FAQ only when user is NOT logged in */}
            {!user && loggedOutItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}

            {/* Show user-specific items only when user IS logged in */}
            {loggedInItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}

            {/* Authentication Section */}
            <div className="nav-auth-section">
              {user ? (
                <div className="nav-user">
                  {/* Combined User Avatar and Profile Link */}
                  <Link 
                    to="/profile" 
                    className="nav-user-profile"
                    onClick={() => setMobileOpen(false)}
                    title="View Profile"
                  >
                    <FaUserCircle className="user-avatar-icon" />
                    <span className="user-name">Hello, {user.name}</span>
                  </Link>
                  <button 
                    onClick={() => { onLogout(); setMobileOpen(false); }}
                    className="logout-btn"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="nav-auth">
                  <Link 
                    to="/login" 
                    className="nav-link login-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <FaSignInAlt />
                    <span>Login</span>
                  </Link>
                  <Link 
                    to="/register" 
                    className="nav-link register-btn"
                    onClick={() => setMobileOpen(false)}
                  >
                    <FaUser />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;