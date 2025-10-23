import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHome,
  FaSearch,
  FaPlusCircle,
  FaQuestionCircle,
  FaInfoCircle
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <div className="footer-logo">
              <FaSearch className="logo-icon" />
              Lost & Found
            </div>
            <p className="footer-description">
              Connecting lost items with their owners through our community-powered platform. 
              Fast, reliable, and secure lost and found service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">
                  <FaHome />
                  <span>Home</span>
                </Link>
              </li>
             
              <li>
                <Link to="/faq">
                  <FaQuestionCircle />
                  <span>FAQ</span>
                </Link>
              </li>

              <li>
                <Link to="/about">
                  <FaInfoCircle />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  <FaEnvelope />
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              
              <li>
                <a href="#privacy">
                  <FaInfoCircle />
                  <span>Privacy Policy</span>
                </a>
              </li>

              <li>
                <a href="#help">
                  <FaQuestionCircle />
                  <span>Help Center</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <span>help@lostfound.com</span>
              </div>
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Community St, City, State 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; 2024 Lost & Found. All rights reserved.
          </p>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#twitter" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#instagram" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;