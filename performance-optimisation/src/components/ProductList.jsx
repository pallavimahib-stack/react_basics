import React, { useState, useMemo, useCallback } from 'react';
import ProductItem from './ProductItem';

const ProductList = () => {
  const [count, setCount] = useState(0);
  const [cart, setCart] = useState([]);

  // Generate a large list of products (could also be memoized if it was heavy)
  const products = useMemo(() => Array.from({ length: 50 }, (_, i) => ({
    id: i,
    name: `Product ${i + 1}`,
    price: Math.floor(Math.random() * 100) + 1,
  })), []);

  // Optimized expensive calculation using useMemo
  const calculationResult = useMemo(() => {
    console.log("Performing expensive calculation...");
    let result = 0;
    for (let i = 0; i < 10000000; i++) {
        result += Math.sqrt(i);
    }
    return result;
  }, []); // Only runs once on mount

  // Optimized event handler using useCallback
  const addToCart = useCallback((product) => {
    setCart((prevCart) => [...prevCart, product]);
  }, []); // Stable reference

  return (
    <div className="product-list">
      <h2>Product List</h2>
      <div className="controls" style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <p>Global State (Counter): {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment Counter (No longer triggers full list re-render)</button>
        <p>Expensive Calculation Result: {calculationResult.toFixed(2)}</p>
        <p>Cart Items: {cart.length}</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {products.map((product) => (
          <ProductItem key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
