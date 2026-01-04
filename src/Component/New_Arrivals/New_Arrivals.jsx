import React from 'react'
import Slider from './New_Arrivals.json';
import DataFetch from './DataFetch';

const New_Arrivals = () => {
  return (
    <>
      <div>
        <h1 className='Tranding-Heading'>New Arrivals</h1>
        <DataFetch Slider={Slider} />
      </div>
    </>
  )
}

export default New_Arrivals;