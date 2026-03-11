import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Cart() {
  const { state, dispatch, totalPrice } = useCart();
  const { addToast } = useToast();
  const { cartItems, isCartOpen } = state;

  const handleCheckout = () => {
    if (window.confirm(`Proceed to checkout for $${totalPrice.toFixed(2)}?`)) {
      dispatch({ type: 'CLEAR_CART' });
      dispatch({ type: 'TOGGLE_CART' });
      addToast('Order placed successfully!', 'success');
    }
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="cart-overlay"
        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
      />
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button 
            className="close-cart-btn"
            onClick={() => dispatch({ type: 'TOGGLE_CART' })}
          >
            &times;
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <button 
                className="continue-shopping"
                onClick={() => dispatch({ type: 'TOGGLE_CART' })}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  
                  <div className="quantity-controls">
                    <button 
                      onClick={() => dispatch({ 
                        type: 'UPDATE_QUANTITY', 
                        payload: { id: item.id, quantity: item.quantity - 1 } 
                      })}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button 
                      onClick={() => dispatch({ 
                        type: 'UPDATE_QUANTITY', 
                        payload: { id: item.id, quantity: item.quantity + 1 } 
                      })}
                    >+</button>
                  </div>
                </div>
                <button 
                  className="remove-item-btn"
                  onClick={() => {
                    dispatch({ type: 'REMOVE_FROM_CART', payload: item.id });
                    addToast(`${item.name} removed from cart`, 'info');
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}
