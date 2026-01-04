import React from 'react'
import Slider from './Feature_Product.json';
import GetData from './GetData';

const Feature_Products = () => {
  return (
    <>
      <div>
        <h1 className='Tranding-Heading'>Featured Products</h1>
        <GetData Slider={Slider} />
      </div>
    </>
  )
}

export default Feature_Products