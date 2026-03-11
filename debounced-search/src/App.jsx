import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import { useDebounce } from './hooks/useDebounce';

// Mock data generator for demonstration
const mockDatabase = Array.from({ length: 150 }, (_, i) => ({
  id: i + 1,
  title: `Premium Item ${i + 1}`,
  description: `This is the detailed description for premium item ${i + 1}. It contains interesting information and metrics.`
}));

const mockApiSearch = async (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query.trim()) {
        resolve([]);
        return;
      }
      const results = mockDatabase.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 800); // Simulate network delay
  });
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounce the search term (500ms delay)
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setIsSearching(true);
      setHasSearched(true);
      
      mockApiSearch(debouncedSearchTerm).then((data) => {
        setResults(data);
        setIsSearching(false);
      });
    } else {
      setResults([]);
      setIsSearching(false);
      setHasSearched(false);
    }
  }, [debouncedSearchTerm]);

  return (
    <main className="app-container">
      <div className="search-section">
        <header className="header">
          <h1>Discover Something New</h1>
          <p>Find what you're looking for with our lightning-fast debounced search.</p>
        </header>

        <SearchBar 
          value={searchTerm} 
          onChange={setSearchTerm} 
          onClear={() => setSearchTerm('')} 
        />
        
        <SearchResults 
          results={results} 
          isLoading={isSearching} 
          hasSearched={hasSearched} 
        />
      </div>
    </main>
  );
}

export default App;
