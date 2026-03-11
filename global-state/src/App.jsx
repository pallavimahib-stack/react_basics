import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './index.css';

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <div className="app-container">
          <Header />
          <main className="main-content">
            <section className="hero">
              <h2>Discover Premium Tech</h2>
              <p>Curated gear for the modern setup.</p>
            </section>
            <ProductList />
          </main>
          <Cart />
        </div>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
