import React, { useState, useEffect } from 'react';
import apiData from '../data/api.json';
import './Product_Page/Filter_Page/Listing_Item/Listing_Item.css';
import './Trending.css';

const Trending = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [items, setItems] = useState([]);
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loadItems = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (!apiData?.trending?.items) {
          throw new Error('Invalid data format');
        }
        setItems(apiData.trending.items);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = items.slice(indexOfFirst, indexOfLast);

  const goTo = (n) => {
    const page = Math.min(Math.max(1, n), totalPages);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  if (loading) return (
    <div className="trending-page">
      <div className="loading-state">Loading trending items...</div>
    </div>
  );

  if (error) return (
    <div className="trending-page">
      <div className="error-state">Error: {error}</div>
    </div>
  );

  return (
    <div className="trending-page">
      <header className="trending-header">
        <div className="trending-header-inner">
          <h1 className="trending-title">Trending Now</h1>
          <p className="trending-subtitle">Showing latest trending items curated for you.</p>
        </div>
      </header>

      <main className="trending-content container">
        <div className="listing-item-container" aria-live="polite">
          {currentItems.length === 0 ? (
            <div className="no-items">No items found</div>
          ) : currentItems.map(item => (
            <div className="listing-item" key={`${item.id}-${item.image || ''}`} onClick={() => openModal(item)} style={{ cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <img src={item.image} alt={item.about || 'Product'} className="listing-item-img" />
                <span className="listing-item-discount">{item.discount}</span>
              </div>
              <p className="listing-item-about">{item.about}</p>
              <div className="listing-item-price-mrp">
                <p className="listing-item-price">{item.price}</p>
                <p className="listing-item-mrp">{item.mrp}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="trending-pagination">
          <button className="pagination-button nav-button" onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1}>Prev</button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
            <button
              key={number}
              className={`pagination-button ${currentPage === number ? 'active' : ''}`}
              onClick={() => goTo(number)} 
            >
              {number}
            </button>
          ))}

          <button className="pagination-button nav-button" onClick={() => goTo(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
        </div>
      </main>

    </div>
  );
};

export default Trending;
