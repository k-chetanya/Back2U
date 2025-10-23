import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../../components/ItemCard';

const FoundItems = ({ items }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const foundItems = useMemo(() => 
    items.filter(item => item.type === 'found'),
    [items]
  );

  const filteredItems = useMemo(() => {
    return foundItems.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [foundItems, searchTerm, categoryFilter]);

  const categories = [...new Set(foundItems.map(item => item.category))];

  return (
    <div className="items-page">
      <div className="container">
        <div className="page-header">
          <h1>Found Items</h1>
          <p>Browse items found by our community members</p>
        </div>

        <div className="page-actions">
          <div className="search-section">
            <div className="search-input-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search found items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="filter-section">
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <Link to="/report" className="btn btn-primary">
            Report Found Item
          </Link>
        </div>

        <div className="items-stats">
          <p>Showing {filteredItems.length} of {foundItems.length} found items</p>
        </div>

        {filteredItems.length > 0 ? (
          <div className="items-grid">
            {filteredItems.map((item, index) => (
              <ItemCard 
                key={item.id} 
                item={item}
                animationDelay={index * 100}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No found items found</h3>
            <p>Try adjusting your search criteria or check back later</p>
            <Link to="/report" className="btn btn-primary">Report a Found Item</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoundItems;