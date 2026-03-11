export default function Navbar({ cart }) {
  const cartCount = cart.length;
  
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">LuxeStore</div>
        <div className="cart-container">
          <div className="cart-icon-wrapper">
            <img src="/cart-icon.png" alt="Cart" className="cart-icon-img" />
            <span className="cart-badge">{cartCount}</span>
          </div>
          
          {cartCount > 0 && (
            <div className="cart-preview">
              <div className="cart-preview-header">Recently Added</div>
              <div className="cart-items-row">
                {cart.slice(-3).reverse().map((item, index) => (
                  <div key={item.cartId} className="cart-item-img-wrapper" style={{ zIndex: 3 - index }}>
                    <img src={item.image} alt={item.name} className="cart-item-thumbnail" />
                  </div>
                ))}
                {cartCount > 3 && <div className="cart-more">+{cartCount - 3}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--glass-border);
          padding: 1rem 0;
        }
        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2rem;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -1px;
          color: var(--text-main);
        }
        .cart-container {
          position: relative;
          display: flex;
          align-items: center;
          padding: 0.5rem;
        }
        .cart-icon-wrapper {
          position: relative;
          cursor: pointer;
          transition: transform 0.2s ease;
          display: flex;
          align-items: center;
        }
        .cart-icon-wrapper:hover {
          transform: scale(1.1);
        }
        .cart-icon-img {
          width: 32px;
          height: 32px;
          object-fit: contain;
        }
        .cart-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
          border: 2px solid #0f172a;
        }
        .cart-preview {
          position: absolute;
          top: 100%;
          right: 0;
          background: rgba(30, 41, 59, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 0.75rem;
          margin-top: 0.5rem;
          min-width: 150px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          transform: translateY(10px);
        }
        .cart-container:hover .cart-preview {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .cart-preview-header {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }
        .cart-items-row {
          display: flex;
          align-items: center;
        }
        .cart-item-img-wrapper {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #1e293b;
          overflow: hidden;
          margin-right: -10px;
          background: #1e293b;
        }
        .cart-item-thumbnail {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .cart-more {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 5px;
          border: 2px solid #1e293b;
        }
      `}</style>
    </nav>
  )
}
