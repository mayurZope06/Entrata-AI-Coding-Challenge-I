import React from 'react';

export function FilterSidebar({ filters, onFilterChange, isInvalidPrice, isOpen }) {
  const categories = ['Audio', 'Wearables', 'Cameras', 'Laptops', 'Phones'];

  return (
    <aside className={`filter-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="filter-section">
        <h3>Category</h3>
        <select 
          value={filters.category} 
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <h3>Price Range</h3>
        <div className="price-inputs">
          <input 
            type="number" 
            placeholder="Min" 
            value={filters.minPrice}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
          />
          <span>-</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
          />
        </div>
        {isInvalidPrice && (
          <div className="error-message">Min price cannot be greater than Max price.</div>
        )}
      </div>

      <div className="filter-section">
        <h3>Minimum Rating</h3>
        <select 
          value={filters.minRating} 
          onChange={(e) => onFilterChange('minRating', e.target.value)}
        >
          <option value="">Any Rating</option>
          <option value="4">4 Stars & Up</option>
          <option value="3">3 Stars & Up</option>
          <option value="2">2 Stars & Up</option>
        </select>
      </div>
    </aside>
  );
}
