import React, { useState } from 'react';
import './Price_Page.css';

const Price_Page = ({ onPriceFilter }) => {
  const [value, setValue] = useState(1249);

  const handleChange = (event) => setValue(event.target.value);

  const applyFilter = () => {
    if (onPriceFilter) onPriceFilter(value !== '' ? Number(value) : null);
  };

  return (
    <div>
      <h2>Price</h2>
      <input type="range" min="0" max="20000" value={value} onChange={handleChange} className='listingData-range' />
      <div className='listingData-input'>
        <div className='listingData-input-left'>
          <p>₹</p>
          <input type='text' value={value} onChange={(e) => setValue(e.target.value)} />
        </div>
        <p>to</p>
        <div className='listingData-input-left'>
          <p>₹</p>
          <input type='text' value='20000' readOnly />
        </div>
      </div>
      <button className='btn-btn' onClick={applyFilter}>APPLY</button>
    </div>
  );
};

export default Price_Page;