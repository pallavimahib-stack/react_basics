
import React from 'react';
import { Link } from 'react-router-dom';

const productsData = [
  { id: '1', name: 'Premium Wireless Headset', price: '$299' },
  { id: '2', name: 'Mechanical Keyboard Pro', price: '$159' },
  { id: '3', name: 'Ultra-Wide Gaming Monitor', price: '$899' },
  { id: '4', name: 'Ergonomic Office Chair', price: '$449' }
];

const Products = () => {
  return (
    <div className="container">
      <h1 className="page-title">Our Products</h1>
      <div className="products-grid">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">{product.price}</p>
            <Link to={`/products/${product.id}`} className="view-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
export { productsData };
