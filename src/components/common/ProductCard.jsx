import React from 'react';

export default function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image || '/images/placeholder.png'}
          alt={product.name}
          onError={(e) => {
            e.target.src = '/images/placeholder.png';
          }}
        />
        {product.discount && (
          <div className="discount-badge">
            -{product.discount}%
          </div>
        )}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="description">{product.description?.substring(0, 60)}...</p>
        <div className="rating">
          {'⭐'.repeat(Math.floor(product.rating || 4))}
          <span className="review-count">({product.reviewCount || 0})</span>
        </div>
        <div className="product-footer">
          <div className="price">
            {product.salePrice && (
              <span className="original-price">₹{product.price}</span>
            )}
            <span className="sale-price">₹{product.salePrice || product.price}</span>
          </div>
          <button
            className="btn btn-small btn-primary"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
        <button
          className="btn-link view-details"
          onClick={() => onViewDetails(product.id)}
        >
          View Details →
        </button>
      </div>
    </div>
  );
}
