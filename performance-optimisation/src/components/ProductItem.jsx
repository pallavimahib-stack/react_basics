import React, { memo } from 'react';

const ProductItem = memo(({ product, addToCart }) => {
  console.log(`Rendering ProductItem: ${product.name}`);
  
  return (
    <div className="product-item" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
});

export default ProductItem;
