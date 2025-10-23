import React from 'react';
import { FaUsers, FaShieldAlt, FaHeart, FaRocket, FaAward, FaHandshake } from 'react-icons/fa';

const About = ({ theme }) => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      description: "Passionate about connecting people with their lost belongings."
    },
    {
      name: "Mike Chen",
      role: "Tech Lead",
      description: "Ensuring our platform is fast, secure, and user-friendly."
    },
    {
      name: "Emily Davis",
      role: "Community Manager",
      description: "Building and nurturing our amazing community of helpers."
    }
  ];

  const values = [
    {
      icon: <FaHeart />,
      title: "Compassion",
      description: "We understand the stress of losing important items and approach every case with empathy."
    },
    {
      icon: <FaShieldAlt />,
      title: "Trust & Safety",
      description: "Your privacy and security are our top priorities in every interaction."
    },
    {
      icon: <FaUsers />,
      title: "Community",
      description: "We believe in the power of community to help reunite people with their belongings."
    },
    {
      icon: <FaHandshake />,
      title: "Integrity",
      description: "We maintain honesty and transparency in all our operations and communications."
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
    hero: {
      textAlign: 'center',
      color: 'white',
      marginBottom: '60px',
    },
    heroTitle: {
      fontSize: '4rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      opacity: 0.9,
      maxWidth: '600px',
      margin: '0 auto',
      lineHeight: '1.6',
    },
    section: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '40px',
      marginBottom: '40px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    },
    sectionTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '30px',
      background: 'linear-gradient(45deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    storyText: {
      fontSize: '1.1rem',
      lineHeight: '1.8',
      color: '#666',
      textAlign: 'center',
      maxWidth: '800px',
      margin: '0 auto',
    },
    valuesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '30px',
      marginTop: '40px',
    },
    valueCard: {
      textAlign: 'center',
      padding: '30px 20px',
      background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
      borderRadius: '15px',
      transition: 'transform 0.3s ease',
    },
    valueIcon: {
      fontSize: '3rem',
      color: '#667eea',
      marginBottom: '20px',
    },
    valueTitle: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333',
    },
    valueDescription: {
      color: '#666',
      lineHeight: '1.6',
    },
    teamGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '30px',
      marginTop: '40px',
    },
    teamCard: {
      textAlign: 'center',
      padding: '30px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '15px',
      color: 'white',
      transition: 'transform 0.3s ease',
    },
    teamName: {
      fontSize: '1.4rem',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    teamRole: {
      fontSize: '1.1rem',
      opacity: 0.9,
      marginBottom: '15px',
      fontStyle: 'italic',
    },
    teamDescription: {
      fontSize: '0.95rem',
      opacity: 0.8,
      lineHeight: '1.5',
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '30px',
      marginTop: '40px',
    },
    statCard: {
      textAlign: 'center',
      padding: '30px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '15px',
      color: 'white',
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    statLabel: {
      fontSize: '1.1rem',
      opacity: 0.9,
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Hero Section */}
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>About Lost & Found</h1>
          <p style={styles.heroSubtitle}>
            We're on a mission to reunite people with their lost belongings through 
            technology and community collaboration.
          </p>
        </div>

        {/* Our Story Section */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Story</h2>
          <p style={styles.storyText}>
            Lost & Found was born from a simple yet powerful idea: what if we could 
            leverage technology to create a more efficient and compassionate way to 
            reunite people with their lost items? Founded in 2024, our platform has 
            already helped thousands of users recover everything from sentimental 
            jewelry to essential everyday items.
          </p>
          <p style={styles.storyText}>
            We believe that every lost item has a story and an owner who misses it. 
            Our dedicated team works tirelessly to improve our platform and expand 
            our community of helpful individuals who make reunions possible.
          </p>

          {/* Stats */}
          <div style={styles.stats}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>2,500+</div>
              <div style={styles.statLabel}>Successful Reunions</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>15K+</div>
              <div style={styles.statLabel}>Community Members</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>95%</div>
              <div style={styles.statLabel}>Satisfaction Rate</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>24/7</div>
              <div style={styles.statLabel}>Active Platform</div>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Values</h2>
          <div style={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} style={styles.valueCard}>
                <div style={styles.valueIcon}>{value.icon}</div>
                <h3 style={styles.valueTitle}>{value.title}</h3>
                <p style={styles.valueDescription}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Meet Our Team</h2>
          <div style={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} style={styles.teamCard}>
                <h3 style={styles.teamName}>{member.name}</h3>
                <p style={styles.teamRole}>{member.role}</p>
                <p style={styles.teamDescription}>{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;