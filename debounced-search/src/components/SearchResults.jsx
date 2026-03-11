import { Loader2 } from 'lucide-react';

export default function SearchResults({ results, isLoading, hasSearched }) {
  if (isLoading) {
    return (
      <div className="results-container loading">
        <Loader2 className="spinner" size={32} />
        <p>Searching...</p>
      </div>
    );
  }

  if (hasSearched && results.length === 0) {
    return (
      <div className="results-container empty">
        <p>No results found. Try a different target.</p>
      </div>
    );
  }

  if (results.length > 0) {
    return (
      <div className="results-container list">
        {results.map((result) => (
          <div key={result.id} className="result-item">
            <h3>{result.title}</h3>
            <p>{result.description}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="results-container prompt">
      <p>Start typing to search...</p>
    </div>
  );
}
