import React from 'react';
import { useLocation } from 'react-router-dom';

const useQuery = () => new URLSearchParams(useLocation().search);

const SearchResults = () => {
  const q = useQuery().get('q') || '';
  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: '0 auto' }}>
      <h1>Search Results</h1>
      <p>Showing results for: <strong>{q}</strong></p>
      {/* Integrate your listing component here with a filtered query */}
    </div>
  );
};

export default SearchResults;
