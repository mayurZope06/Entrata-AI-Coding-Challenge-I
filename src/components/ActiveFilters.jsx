import React from 'react';
import { X } from 'lucide-react';

export function ActiveFilters({ filters, onRemove, onClearAll }) {
  const activeKeys = Object.keys(filters).filter(key => filters[key] !== '');
  
  if (activeKeys.length === 0) return null;

  const getLabel = (key, value) => {
    switch(key) {
      case 'category': return `Category: ${value}`;
      case 'minPrice': return `Min: $${value}`;
      case 'maxPrice': return `Max: $${value}`;
      case 'minRating': return `Rating: ${value}+`;
      default: return value;
    }
  };

  return (
    <div className="active-filters">
      {activeKeys.map(key => (
        <div key={key} className="filter-chip">
          {getLabel(key, filters[key])}
          <button onClick={() => onRemove(key)} aria-label={`Remove ${key} filter`}>
            <X size={14} />
          </button>
        </div>
      ))}
      <button className="clear-all" onClick={onClearAll}>Clear All</button>
    </div>
  );
}
