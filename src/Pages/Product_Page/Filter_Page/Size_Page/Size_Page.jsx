import React, { useState } from 'react';
import './Size_Page.css';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const Size_Page = ({ onSizeFilter }) => {
  const [selected, setSelected] = useState(null);

  const handleClick = (size) => {
    const newSize = selected === size ? null : size;
    setSelected(newSize);
    if (onSizeFilter) onSizeFilter(newSize);
  };

  return (
    <div className='size-page'>
      <h2><strong>Size</strong></h2>
      <div className='size-list'>
        {sizes.map(s => (
          <button
            key={s}
            className={`size-btn ${selected === s ? 'active' : ''}`}
            onClick={() => handleClick(s)}
            type='button'
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Size_Page;
