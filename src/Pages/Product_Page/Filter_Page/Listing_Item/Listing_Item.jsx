import React, { useEffect, useState } from 'react';
import ListingItem, { ListingItem as LocalListing } from './ListingItem';
import './Listing_Item.css';
import { useCart } from '../../../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Listing_Item = ({ items }) => {
  const source = Array.isArray(items) && items.length ? items : LocalListing;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1); // new
  const itemsPerPage = 12;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadItems = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (!ListingItem) {
          throw new Error('Invalid data format');
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadItems();
    setCurrentPage(1); // reset page when items change
    setQuantity(1);
  }, [items]);

  // reset quantity whenever a new product is selected in modal
  useEffect(() => {
    setQuantity(1);
  }, [selectedImage]);

  // Calculate pagination indexes
  const totalPages = Math.max(1, Math.ceil(source.length / itemsPerPage));
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = source.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  const handlePrevPage = (n) => {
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

  const handleImageClick = (item) => {
    window.scrollTo(0, 0);
    navigate(`/product/${item.id}`);
  };

  return (
    <>
      <div className='listing-item-container'>
        {currentItems.length === 0 ? (
          <div className='no-items'>No items found</div>
        ) : currentItems.map(item => (
          <div
            className='listing-item'
            key={`${item.id}-${item.image || ''}`}
            onClick={() => handleImageClick(item)}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={item.image}
                alt={item.about || 'Product'}
                className='listing-item-img'
                style={{ pointerEvents: 'none' }}
              />
              <span className='listing-item-discount'>{item.discount}</span>
            </div>
            <p
              className='listing-item-about'
              style={{ pointerEvents: 'none' }}
            >
              {item.about}
            </p>
            <div className='listing-item-price-mrp'>
              <p className='listing-item-price' style={{ pointerEvents: 'none' }}>{item.price}</p>
              <p className='listing-item-mrp' style={{ pointerEvents: 'none' }}>{item.mrp}</p>
            </div>
          </div>
        ))}
      </div>

      <div className='pagination'>
        <button className='pagination-button nav-button' onClick={() => handlePrevPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
          <button
            key={number}
            className={`pagination-button ${currentPage === number ? 'active' : ''}`}
            onClick={() => handlePageChange(number)}
          >
            {number}
          </button>
        ))}
        <button className='pagination-button nav-button' onClick={() => handlePrevPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
      </div>

      {selectedImage && (
        <div className='image-modal' onClick={() => setSelectedImage(null)}>
          <div className='modal-content' onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.image} alt={selectedImage.about} />
            <div className='modal-details'>
              <h2>{selectedImage.about}</h2>
              <p style={{ textDecoration: 'line-through', color: '#9CA3AF' }}>{selectedImage.price}</p>
              <p style={{ fontWeight: 700, color: '#111827' }}>{selectedImage.mrp}</p>
              <p style={{ marginTop: 8 }}>{selectedImage.discount}</p>

              {/* count how many identical products exist in current source */}
              {(() => {
                const sameCount = source.filter(p => (p.about || '').trim() === (selectedImage.about || '').trim()).length;
                return <p style={{ marginTop: 10, color: '#6b7280' }}>Available (same items): {sameCount}</p>;
              })()}

              {/* quantity selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  type="button"
                  className="btn-btn"
                  style={{ padding: '6px 10px' }}
                >-</button>
                <input
                  type="number"
                  value={quantity}
                  min={1}
                  max={source.filter(p => (p.about || '').trim() === (selectedImage.about || '').trim()).length || 1}
                  onChange={(e) => {
                    const v = Number(e.target.value) || 1;
                    const max = source.filter(p => (p.about || '').trim() === (selectedImage.about || '').trim()).length || 1;
                    setQuantity(Math.min(Math.max(1, v), max));
                  }}
                  style={{ width: 70, textAlign: 'center', padding: '6px 8px', borderRadius: 6, border: '1px solid #e6e9ef' }}
                />
                <button
                  onClick={() => {
                    const max = source.filter(p => (p.about || '').trim() === (selectedImage.about || '').trim()).length || 1;
                    setQuantity(q => Math.min(max, q + 1));
                  }}
                  type="button"
                  className="btn-btn"
                  style={{ padding: '6px 10px' }}
                >+</button>
              </div>

              <div style={{ marginTop: 16 }}>
                <button
                  style={{ padding: '10px 14px', background: '#111827', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}
                  onClick={() => addToCart(selectedImage)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Listing_Item;