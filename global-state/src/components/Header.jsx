import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function Header() {
  const { totalItems, dispatch } = useCart();
  const [isBumped, setIsBumped] = useState(false);

  useEffect(() => {
    if (totalItems === 0) return;
    setIsBumped(true);
    const timer = setTimeout(() => setIsBumped(false), 300);
    return () => clearTimeout(timer);
  }, [totalItems]);

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">TechStore</h1>
        <button 
          className="cart-toggle-btn"
          onClick={() => dispatch({ type: 'TOGGLE_CART' })}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          {totalItems > 0 && <span className={`cart-badge ${isBumped ? 'bump' : ''}`}>{totalItems}</span>}
        </button>
      </div>
    </header>
  );
}
