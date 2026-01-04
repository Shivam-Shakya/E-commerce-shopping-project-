import React, { useEffect, useState } from 'react';
import './Filter_Page.css';
import ColorFetchData from './ColorPage/ColorFetchData';
import Price_Page from './Price_Page/Price_Page';
import Size_Page from './Size_Page/Size_Page';
import Listing_Item from './Listing_Item/Listing_Item';
import { ListingItem as LocalListing } from './Listing_Item/ListingItem';
import { useSearchParams } from 'react-router-dom';

const parsePrice = (priceStr) => {
  if (!priceStr) return 0;
  const num = priceStr.toString().replace(/[^\d.]/g, '');
  return num ? Math.round(parseFloat(num)) : 0;
};

const Filter_Page = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({ color: null, priceMax: null, size: null, fabric: null });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const id = searchParams.get('id');
    const color = searchParams.get('color');
    const fabric = searchParams.get('fabric');
    const style = searchParams.get('style');
    let products = [];
    if (id) {
      const category = LocalListing.find(cat => cat.id === parseInt(id));
      if (category && category.children) {
        products = category.children;
      } else {
        products = [];
      }
    } else {
      // If no id, show all products from all categories
      products = LocalListing.flatMap(cat => cat.children || []);
    }
    setAllProducts(products);
    setFilteredProducts(products);

    // Apply filters from URL if present
    setFilters(prev => ({
      ...prev,
      color: color || null,
      fabric: fabric || null,
      style: style || null
    }));
  }, [searchParams]);

  // apply filters whenever allProducts or filters change
  useEffect(() => {
    const lowerColor = filters.color ? filters.color.toLowerCase() : null;
    const lowerSize = filters.size ? String(filters.size).toLowerCase() : null;
    const lowerFabric = filters.fabric ? filters.fabric.toLowerCase() : null;
    const lowerStyle = filters.style ? filters.style.toLowerCase() : null;
    const priceMax = filters.priceMax != null ? Number(filters.priceMax) : null;

    const result = allProducts.filter(item => {
      let colorMatch = true;
      if (lowerColor) {
        if (item.color) colorMatch = String(item.color).toLowerCase() === lowerColor;
        else colorMatch = (item.about || '').toLowerCase().includes(lowerColor);
      }

      let sizeMatch = true;
      if (lowerSize) {
        if (item.size) sizeMatch = String(item.size).toLowerCase() === lowerSize;
        else sizeMatch = (item.about || '').toLowerCase().includes(lowerSize);
      }

      let fabricMatch = true;
      if (lowerFabric) {
        if (item.fabric) fabricMatch = String(item.fabric).toLowerCase() === lowerFabric;
        else fabricMatch = (item.about || 'Loading').toLowerCase().includes(lowerFabric);
      }

      let styleMatch = true;
      if (lowerStyle) {
        if (item.style) styleMatch = String(item.style).toLowerCase() === lowerStyle;
        else styleMatch = (item.about || '').toLowerCase().includes(lowerStyle);
      }

      let priceMatch = true;
      if (priceMax != null) {
        const p = parsePrice(item.price || item.mrp);
        priceMatch = p <= priceMax;
      }

      return colorMatch && sizeMatch && fabricMatch && styleMatch && priceMatch;
    });

    setFilteredProducts(result);
  }, [allProducts, filters]);

  const handleColorFilter = (colorName) => {
    setFilters(prev => ({ ...prev, color: colorName }));
  };

  const handlePriceFilter = (priceMax) => {
    setFilters(prev => ({ ...prev, priceMax: priceMax != null ? Number(priceMax) : null }));
  };

  const handleSizeFilter = (sizeValue) => {
    setFilters(prev => ({ ...prev, size: sizeValue }));
  };

  const toggleFilters = () => setFiltersOpen(v => !v);

  return (
    <>
      <section className='filter-page-item'>
        <div className='filter-page-items'>
          <div className='filter-page-item-left'>
            <h2>Filter Item</h2>
            <p className='results-count'>{filteredProducts.length} results</p>
          </div>
          <div className='filter-page-item-right'>
            <h3>SORT BY</h3>
            <input type='text' placeholder='Search / Sort...' />
          </div>
        </div>
      </section>

      <section className='listingData'>
        <button
          className='filter-toggle-btn'
          onClick={toggleFilters}
          aria-expanded={filtersOpen}
          aria-controls='filters-panel'
        >
          {filtersOpen ? 'Hide Filters' : 'Show Filters'}
        </button>

        <div className={`listingData-left ${filtersOpen ? 'open' : ''}`} id='filters-panel'>
          <div className='filters-wrapper'>
            <Price_Page onPriceFilter={handlePriceFilter} />
            <hr />
            <ColorFetchData onColorFilter={handleColorFilter} />
            <hr />
            <Size_Page onSizeFilter={handleSizeFilter} />
          </div>
        </div>

        <div className='listingData-right'>
          {filteredProducts.length === 0 ? (
            <p className='productNotFound'>Product not found</p>
          ) : (
            <Listing_Item items={filteredProducts} />
          )}
        </div>
      </section>
    </>
  );
};

export default Filter_Page;