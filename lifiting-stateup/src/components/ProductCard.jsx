export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>
        <button className="add-button" onClick={() => onAddToCart(product)}>
          <span>Add to Cart</span>
        </button>
      </div>
      <style>{`
        .product-card {
          background: var(--card-bg);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(5px);
        }
        .product-card:hover {
          transform: translateY(-10px);
          border-color: rgba(99, 102, 241, 0.4);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        .image-wrapper {
          height: 240px;
          overflow: hidden;
        }
        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .image-wrapper img {
          transform: scale(1.1);
        }
        .product-info {
          padding: 1.5rem;
        }
        .product-info h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--text-main);
        }
        .price {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }
        .add-button {
          width: 100%;
          padding: 0.75rem;
          border-radius: 12px;
          border: none;
          background: var(--primary);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }
        .add-button:hover {
          background: var(--primary-hover);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }
        .add-button:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  )
}
