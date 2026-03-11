import { useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'

const PRODUCTS = [
  { id: 1, name: 'Premium Leather Boots', price: 189, image: '/leather-boots.png' },
  { id: 2, name: 'Minimalist Watch', price: 299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Wireless Headphones', price: 159, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Smart Sunglasses', price: 450, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400' },
]

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, { ...product, cartId: Date.now() }])
  }

  return (
    <div className="app">
      <Navbar cart={cart} />
      <main className="container">
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Curated Collection
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
            Discover our range of premium products designed for quality and style.
          </p>
        </header>
        <ProductList products={PRODUCTS} onAddToCart={addToCart} />
      </main>
    </div>
  )
}

export default App
