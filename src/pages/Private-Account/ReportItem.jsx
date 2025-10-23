import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaImage, FaTimes } from 'react-icons/fa';

const ReportItem = ({ onAddItem }) => {
  const [formData, setFormData] = useState({
    type: 'lost',
    title: '',
    description: '',
    location: '',
    category: 'personal',
    contact: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const categories = {
    personal: ['Wallet', 'Keys', 'Phone', 'Jewelry', 'Bag', 'Glasses', 'Other'],
    electronics: ['Laptop', 'Tablet', 'Camera', 'Headphones', 'Charger', 'Other'],
    documents: ['ID Card', 'Passport', 'Driver License', 'Credit Card', 'Other'],
    clothing: ['Jacket', 'Hat', 'Scarf', 'Gloves', 'Other'],
    other: ['Books', 'Sports Equipment', 'Pet', 'Other']
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (PNG, JPG, JPEG)');
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      setFormData(prev => ({
        ...prev,
        image: file
      }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null
    }));
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Convert image to base64 for storage
    let imageBase64 = null;
    if (formData.image) {
      imageBase64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve(e.target.result);
        };
        reader.readAsDataURL(formData.image);
      });
    }

    const newItem = onAddItem({
      ...formData,
      image: imageBase64
    });
    navigate(`/item/${newItem.id}`);
  };

  return (
    <div className="report-page">
      <div className="container">
        <div className="page-header">
          <h1>Report {formData.type === 'lost' ? 'Lost' : 'Found'} Item</h1>
          <p>Help reunite items with their owners</p>
        </div>

        <div className="report-form-container">
          <form onSubmit={handleSubmit} className="report-form">
            <div className="form-section">
              <h3>Item Type</h3>
              <div className="type-selector">
                <button
                  type="button"
                  className={`type-btn ${formData.type === 'lost' ? 'active lost' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: 'lost' }))}
                >
                  🏷️ I Lost Something
                </button>
                <button
                  type="button"
                  className={`type-btn ${formData.type === 'found' ? 'active found' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: 'found' }))}
                >
                  🔍 I Found Something
                </button>
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="form-section">
              <h3>Item Image (Optional)</h3>
              <div className="image-upload-container">
                <label className="image-upload-label">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="image-upload-input"
                  />
                  {imagePreview ? (
                    <div className="image-preview-container">
                      <img src={imagePreview} alt="Preview" className="image-preview" />
                      <button 
                        type="button" 
                        className="remove-image-btn"
                        onClick={removeImage}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ) : (
                    <div className="image-upload-placeholder">
                      <FaCloudUploadAlt className="upload-icon" />
                      <div className="upload-text">
                        <div className="upload-title">Click to upload image</div>
                        <div className="upload-subtitle">PNG, JPG, JPEG up to 5MB</div>
                      </div>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="form-section">
              <h3>Item Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select 
                    name="category" 
                    value={formData.category}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="personal">Personal Items</option>
                    <option value="electronics">Electronics</option>
                    <option value="documents">Documents</option>
                    <option value="clothing">Clothing</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Item Name *</label>
                  <select 
                    name="title" 
                    value={formData.title}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select an item</option>
                    {categories[formData.category].map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the item in detail (color, brand, size, distinguishing features, contents if wallet/bag...)"
                  className="form-textarea"
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Location *</label>
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Where was it lost/found? (e.g., 'Central Park, near fountain', 'Bus #42', 'Coffee Shop Main St')"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Information</label>
                <input 
                  type="text" 
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="How should people contact you? (email, phone, etc.)"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-large">
                {formData.type === 'lost' ? '🚨 Report Lost Item' : '✅ Report Found Item'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportItem;