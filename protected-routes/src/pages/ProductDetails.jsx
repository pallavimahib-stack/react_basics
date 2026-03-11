
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from './Products';

const ProductDetails = () => {
  const { id } = useParams();
  const product = productsData.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found</h2>
        <Link to="/products" className="back-link">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="details-container">
        <Link to="/products" className="back-link">← Back to Products</Link>
        <div className="product-id-badge">PRODUCT ID: {id}</div>
        <h1 className="page-title">{product.name}</h1>
        <p className="product-price" style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
          {product.price}
        </p>
        <p className="page-content">
          Experience the pinnacle of technology with our {product.name}. 
          Designed for professionals and enthusiasts alike, this product offers 
          unparalleled performance and reliability.
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
