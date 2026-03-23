import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchProducts } from '../../services/productService';

const SearchBar = ({ placeholder = "Search products..." }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSearch = async (value) => {
    setQuery(value);
    if (value.trim().length > 0) {
      const searchResults = await searchProducts(value);
      setResults(searchResults);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    setShowResults(false);
    setQuery('');
  };

  return (
    <div className="navbar-search" ref={searchRef} style={{ position: 'relative', display: 'inline-block' }}>
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        style={{ padding: '10px 15px', border: '2px solid #ccc', borderRadius: '4px', fontSize: '14px', width: '250px' }}
      />
      {showResults && (
        <ul style={{
          position: 'absolute',
          backgroundColor: '#fff',
          border: '2px solid #ccc',
          borderRadius: '8px',
          listStyle: 'none',
          padding: '8px 0',
          margin: '4px 0 0 0',
          zIndex: 1000,
          width: '200%',
          maxWidth: '400px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'block',
          overflow: 'hidden'
        }}>
          {results.length > 0 ? (
            results.map((item) => (
              <li key={item.id} onClick={() => handleProductClick(item.id)} style={{ display: 'flex', alignItems: 'center', padding: '8px 12px', cursor: 'pointer' }}>
                <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', marginRight: '10px' }} />
                <span>{item.name}</span>
              </li>
            ))
          ) : (
            <li style={{ padding: '8px 12px' }}>No products found</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;