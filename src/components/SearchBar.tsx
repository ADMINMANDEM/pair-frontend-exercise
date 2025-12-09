import React, { useState, useEffect, useMemo } from 'react';
import { debounce } from '../utils/debounce';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  // Create debounced search function
  const debouncedSearch = useMemo(
    () => debounce((searchQuery: string) => {
      onSearch(searchQuery);
    }, 300),
    [onSearch]
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return (
    <div className="search-bar">
      <label htmlFor="search-input" className="search-label">
        Search sessions
      </label>
      <input
        id="search-input"
        type="text"
        className="search-input"
        placeholder="Search by title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search sessions by title"
      />
    </div>
  );
};

