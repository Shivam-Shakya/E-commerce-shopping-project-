import React, { useState } from 'react';
import { ListingItem } from './Product_Page/Filter_Page/Listing_Item/ListingItem';
import './Product_Page/Filter_Page/Listing_Item/Listing_Item.css';

const ReviewAll = () => {
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const openModal = (item) => {
    setSelected(item);
    setQuantity(1);
  };

  const closeModal = () => setSelected(null);

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(ListingItem, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'listing-items.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0 }}>Review All Products</h1>
          <p style={{ margin: '6px 0 0', color: '#6b7280' }}>Total items: {ListingItem.length}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-btn" onClick={downloadJSON}>Download JSON</button>
        </div>
      </div>

      <div className="listing-item-container" aria-live="polite">
        {ListingItem.map(item => (
          <div className="listing-item" key={`${item.id}-${item.image || ''}`}>
            <div style={{ position: 'relative' }}>
              <img src={item.image} alt={item.about || 'Product'} className="listing-item-img" />
              <span className="listing-item-discount">{item.discount}</span>
            </div>
            <p className="listing-item-about">{item.about}</p>
            <div className="listing-item-price-mrp">
              <p className="listing-item-price">{item.price}</p>
              <p className="listing-item-mrp">{item.mrp}</p>
            </div>
            <div style={{ padding: '12px 14px 18px', display: 'flex', gap: 8 }}>
              <button className="btn-btn" onClick={() => openModal(item)} type="button">Review</button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="image-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.about} style={{ width: '50%', borderRadius: 8, objectFit: 'cover' }} />
            <div className="modal-details" style={{ padding: 12 }}>
              <h2 style={{ marginTop: 0 }}>{selected.about}</h2>
              <p style={{ fontWeight: 700 }}>{selected.price}</p>
              <p style={{ textDecoration: 'line-through', color: '#9CA3AF' }}>{selected.mrp}</p>
              <p style={{ marginTop: 8 }}>{selected.discount}</p>
              <p style={{ color: '#6b7280' }}>Category: {selected.category || 'N/A'}</p>
              <p style={{ color: '#6b7280' }}>Color: {selected.color || 'N/A'} • Size: {selected.size || 'N/A'}</p>

              <p style={{ marginTop: 12, color: '#6b7280' }}>
                Available (same items): {ListingItem.filter(p => (p.about || '').trim() === (selected.about || '').trim()).length}
              </p>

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
                  max={ListingItem.filter(p => (p.about || '').trim() === (selected.about || '').trim()).length || 1}
                  onChange={(e) => {
                    const v = Number(e.target.value) || 1;
                    const max = ListingItem.filter(p => (p.about || '').trim() === (selected.about || '').trim()).length || 1;
                    setQuantity(Math.min(Math.max(1, v), max));
                  }}
                  style={{ width: 80, textAlign: 'center', padding: '6px 8px', borderRadius: 6, border: '1px solid #e6e9ef' }}
                />
                <button
                  onClick={() => {
                    const max = ListingItem.filter(p => (p.about || '').trim() === (selected.about || '').trim()).length || 1;
                    setQuantity(q => Math.min(max, q + 1));
                  }}
                  type="button"
                  className="btn-btn"
                  style={{ padding: '6px 10px' }}
                >+</button>
              </div>

              <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <button className="btn-btn">Add to Cart</button>
                <button onClick={closeModal} className="pagination-button">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewAll;
