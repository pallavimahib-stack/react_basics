import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from './Products';

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page-container">
        <h1>Product not found</h1>
        <Link to="/products" className="back-btn">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="details-card">
        <Link to="/products" className="back-link">← Back</Link>
        <div className="details-content">
          <img src={product.image} alt={product.name} className="details-image" />
          <div className="details-info">
            <h1>{product.name}</h1>
            <p className="price">{product.price}</p>
            <p className="description">
              This is a premium {product.name.toLowerCase()} that offers exceptional performance and style. 
              Designed for those who demand the best in quality and innovation.
            </p>
            <button className="buy-btn">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
