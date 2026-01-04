import React, { useState } from 'react';
import './Color_Page.css';
import { ColorData } from './ColorData';

const ColorFetchData = ({ onColorFilter }) => {
  const [selectedColor, setSelectedColor] = useState(null);

  const handleColorClick = (colorName) => {
    if (selectedColor === colorName) {
      setSelectedColor(null);
      onColorFilter && onColorFilter(null);
    } else {
      setSelectedColor(colorName);
      onColorFilter && onColorFilter(colorName);
    }
  };

  return (
    <section className='color-page' aria-label='Color filter'>
      <h2><strong>Colors</strong></h2>
      <div className='color-rung'>
        {ColorData.map((item) => (
          <button
            key={item.name}
            type="button"
            className={`color-rung-color ${selectedColor === item.name ? 'active' : ''}`}
            onClick={() => handleColorClick(item.name)}
            aria-pressed={selectedColor === item.name}
          >
            {item.img ? (
              <img src={item.img} alt={item.name} className='color-imgs' />
            ) : (
              <span
                className='color-imgs'
                style={{
                  backgroundColor: item.hex,
                  border: item.name === 'White' ? '1px solid #e6e9ef' : undefined
                }}
                aria-hidden="true"
              />
            )}
            <p>{item.name}</p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ColorFetchData;