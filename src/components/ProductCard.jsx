import React from 'react';
import { Star } from 'lucide-react';

export function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="img-placeholder">
        {product.category} Image
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h4>{product.name}</h4>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <div className="product-rating">
          <span>{product.rating}</span>
          <Star size={16} fill="currentColor" />
        </div>
      </div>
    </div>
  );
}
