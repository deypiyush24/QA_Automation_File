import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import './SearchBar.css';

const MOCK_PRODUCTS = [
  "Automation Framework Pro",
  "Selenium WebDriver Guide",
  "Playwright Mastery",
  "Cypress Testing Book",
  "Appium Mobile Testing",
  "QA Engineering Shirt",
  "Testing Coffee Mug"
];

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (query.length < 3) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    setIsOpen(true);
    
    // Simulate network latency (Race condition automation target)
    const timeoutId = setTimeout(() => {
      const filtered = MOCK_PRODUCTS.filter(p => 
        p.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="search-wrapper">
      <input 
        type="text" 
        placeholder="Search products... (min 3 chars)" 
        id="global-search" 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />
      <Search className="search-icon" size={18} />
      
      {isOpen && (
        <div className="search-dropdown" id="search-suggestions">
          {isLoading ? (
            <div className="search-loading" id="search-spinner">Searching...</div>
          ) : results.length > 0 ? (
            <ul id="suggestion-list">
              {results.map((req, i) => (
                <li key={i} className="suggestion-item">{req}</li>
              ))}
            </ul>
          ) : (
            <div className="no-results" id="search-no-results">No products found</div>
          )}
        </div>
      )}
    </div>
  );
}
