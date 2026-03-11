import { useState, useEffect, useMemo } from 'react'
import SearchBar from './components/SearchBar'
import ProductCard from './components/ProductCard'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Derived state: filtered products
  // Optimized with useMemo to only re-filter when products or searchTerm change
  const filteredProducts = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();
    if (!search) return products;

    return products.filter(product => 
      product.title.toLowerCase().includes(search) || 
      product.category.toLowerCase().includes(search)
    );
  }, [products, searchTerm]);

  return (
    <div className="app">
      <h1>Premium Store</h1>
      
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {isLoading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Curating your collection...</p>
        </div>
      ) : error ? (
        <div className="error-message">Error: {error}</div>
      ) : (
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="no-results">
              No products found matching "{searchTerm}"
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App
