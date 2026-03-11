import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-category">{product.category}</div>
      <h3 className="product-title" title={product.title}>{product.title}</h3>
      <div className="product-price">${product.price.toFixed(2)}</div>
    </div>
  );
};

export default ProductCard;
