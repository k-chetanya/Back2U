import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';

const FAQ = ({ theme }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqItems = [
    {
      question: "How do I report a lost item?",
      answer: "To report a lost item, simply click on the 'Report' button in the navigation menu, fill out the form with details about your lost item, including description, location, and contact information. Your report will be visible to our community members."
    },
    {
      question: "What should I do if I find someone's lost item?",
      answer: "If you find a lost item, please report it through our platform. Click 'Report', select 'Found Item', and provide as much detail as possible. The owner can then contact you through the provided contact information."
    },
    {
      question: "Is there a fee for using this service?",
      answer: "No, our lost and found service is completely free for both reporting lost items and found items. We believe in helping our community without any financial barriers."
    },
    {
      question: "How do I claim a found item that matches my lost item?",
      answer: "When you find a matching item in the 'Found Items' section, click on the item details and use the contact information provided to reach out to the finder. Always verify the item's details before claiming."
    },
    {
      question: "What types of items can I report?",
      answer: "You can report any personal items including wallets, phones, keys, bags, documents, jewelry, electronics, and other valuables. Please be as descriptive as possible to help with identification."
    },
    {
      question: "How long are lost item reports kept active?",
      answer: "Lost item reports remain active for 90 days. After this period, they are automatically archived. You can always renew your report if the item hasn't been found."
    },
    {
      question: "Is my personal information safe?",
      answer: "Yes, we take privacy seriously. Your contact information is only shared with users who have matching items. We never sell or share your data with third parties."
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
    },
    content: {
      maxWidth: '800px',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px',
    },
    title: {
      fontSize: '3rem',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '10px',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#666',
      marginBottom: '30px',
    },
    icon: {
      fontSize: '4rem',
      color: '#667eea',
      marginBottom: '20px',
    },
    faqList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    faqItem: {
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    },
    faqQuestion: {
      padding: '20px',
      background: '#f8f9fa',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    faqQuestionText: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      margin: 0,
    },
    faqAnswer: {
      padding: '0 20px',
      maxHeight: '0',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      background: '#fff',
    },
    faqAnswerActive: {
      padding: '20px',
      maxHeight: '500px',
    },
    answerText: {
      color: '#666',
      lineHeight: '1.6',
      margin: 0,
    },
    contactSection: {
      marginTop: '40px',
      padding: '30px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '15px',
      textAlign: 'center',
      color: 'white',
    },
    contactTitle: {
      fontSize: '1.5rem',
      marginBottom: '15px',
    },
    contactText: {
      fontSize: '1.1rem',
      opacity: 0.9,
    }
  };

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.header}>
          <FaQuestionCircle style={styles.icon} />
          <h1 style={styles.title}>Frequently Asked Questions</h1>
          <p style={styles.subtitle}>
            Find answers to common questions about our lost and found service
          </p>
        </div>

        <div style={styles.faqList}>
          {faqItems.map((item, index) => (
            <div key={index} style={styles.faqItem}>
              <div 
                style={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
              >
                <h3 style={styles.faqQuestionText}>{item.question}</h3>
                {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              <div 
                style={{
                  ...styles.faqAnswer,
                  ...(activeIndex === index && styles.faqAnswerActive)
                }}
              >
                <p style={styles.answerText}>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.contactSection}>
          <h3 style={styles.contactTitle}>Still have questions?</h3>
          <p style={styles.contactText}>
            Can't find the answer you're looking for? Please reach out to our friendly team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;