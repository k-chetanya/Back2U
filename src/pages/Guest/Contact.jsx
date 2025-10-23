import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaClock, FaUser, FaComment } from 'react-icons/fa';

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email Us',
      details: 'help@lostfound.com',
      description: 'Send us an email anytime'
    },
    {
      icon: <FaPhone />,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      description: 'Mon-Fri from 9am to 6pm'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Visit Us',
      details: '123 Community St, City',
      description: 'State 12345, Country'
    },
    {
      icon: <FaClock />,
      title: 'Response Time',
      details: 'Within 24 hours',
      description: 'We reply quickly to all inquiries'
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      color: 'white',
      marginBottom: '50px',
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: 'bold',
      marginBottom: '15px',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    },
    subtitle: {
      fontSize: '1.2rem',
      opacity: 0.9,
    },
    mainContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
      alignItems: 'start',
    },
    contactInfo: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    },
    contactForm: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    },
    sectionTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '30px',
      background: 'linear-gradient(45deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    contactGrid: {
      display: 'grid',
      gap: '25px',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '20px',
      padding: '20px',
      background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
      borderRadius: '12px',
      transition: 'transform 0.3s ease',
    },
    contactIcon: {
      fontSize: '2rem',
      color: '#667eea',
      marginTop: '5px',
    },
    contactDetails: {
      flex: 1,
    },
    contactTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      marginBottom: '5px',
      color: '#333',
    },
    contactDetail: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#667eea',
      marginBottom: '5px',
    },
    contactDescription: {
      color: '#666',
      fontSize: '0.9rem',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    label: {
      fontWeight: '600',
      color: '#333',
      fontSize: '0.95rem',
    },
    input: {
      padding: '15px',
      border: '2px solid #e0e0e0',
      borderRadius: '10px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit',
    },
    textarea: {
      padding: '15px',
      border: '2px solid #e0e0e0',
      borderRadius: '10px',
      fontSize: '1rem',
      minHeight: '120px',
      resize: 'vertical',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit',
    },
    inputFocus: {
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
      outline: 'none',
    },
    submitButton: {
      padding: '15px 30px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
    },
    mapPlaceholder: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '15px',
      padding: '40px',
      textAlign: 'center',
      color: 'white',
      marginTop: '30px',
    },
    mapTitle: {
      fontSize: '1.3rem',
      marginBottom: '15px',
    }
  };

  const handleInputFocus = (e) => {
    e.target.style.borderColor = '#667eea';
    e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
  };

  const handleInputBlur = (e) => {
    e.target.style.borderColor = '#e0e0e0';
    e.target.style.boxShadow = 'none';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Get In Touch</h1>
          <p style={styles.subtitle}>
            Have questions or need assistance? We're here to help you reunite with your lost items.
          </p>
        </div>

        {/* Main Content */}
        <div style={styles.mainContent}>
          {/* Contact Information */}
          <div style={styles.contactInfo}>
            <h2 style={styles.sectionTitle}>Contact Information</h2>
            <div style={styles.contactGrid}>
              {contactInfo.map((item, index) => (
                <div key={index} style={styles.contactItem}>
                  <div style={styles.contactIcon}>{item.icon}</div>
                  <div style={styles.contactDetails}>
                    <h3 style={styles.contactTitle}>{item.title}</h3>
                    <p style={styles.contactDetail}>{item.details}</p>
                    <p style={styles.contactDescription}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div style={styles.mapPlaceholder}>
              <h3 style={styles.mapTitle}>📍 Our Location</h3>
              <p>Visit us at our main office. We'd love to meet you in person!</p>
            </div>
          </div>

          {/* Contact Form */}
          <div style={styles.contactForm}>
            <h2 style={styles.sectionTitle}>Send us a Message</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  <FaUser style={{ marginRight: '8px' }} />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  <FaEnvelope style={{ marginRight: '8px' }} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  <FaComment style={{ marginRight: '8px' }} />
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  style={styles.textarea}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  required
                />
              </div>

              <button type="submit" style={styles.submitButton}>
                <FaPaperPlane />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;