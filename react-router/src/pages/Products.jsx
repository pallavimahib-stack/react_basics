import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  { id: 1, name: 'Premium Laptop', price: '$1299', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'Sleek Smartphone', price: '$899', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'Wireless Headphones', price: '$299', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80' },
];

const Products = () => {
  return (
    <div className="page-container">
      <h1 className="title">Our Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
export { products };
