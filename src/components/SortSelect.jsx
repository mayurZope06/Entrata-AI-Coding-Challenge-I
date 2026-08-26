import React from 'react';

export function SortSelect({ sort, onSortChange }) {
  const value = `${sort.field}-${sort.order}`;

  const handleChange = (e) => {
    const [field, order] = e.target.value.split('-');
    onSortChange(field, order);
  };

  return (
    <select value={value} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
      <option value="default-asc">Relevance (Default)</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="rating-desc">Rating: High to Low</option>
      <option value="rating-asc">Rating: Low to High</option>
    </select>
  );
}
