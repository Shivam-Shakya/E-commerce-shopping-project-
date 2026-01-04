import React from 'react'
import './Trending_Collection.css';
import { NavLink } from 'react-router-dom';

const Tranding_Collection = () => {
  return (
    <>
      <h1 className='Tranding-Heading'>Trending Collections</h1>
      <div className='tranding-collection'>
        <div>
          <NavLink to='/listing?id=111104' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/7_400x.png?v=1751613399' alt='' />
          <h3>Festival Saree</h3>
          </NavLink>
        </div>
        <div>
          <NavLink to='/listing?id=111128' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/2_400x.png?v=1751613399' alt='' />
          <h3>Co-Ords</h3>
          </NavLink>
        </div>
        <div>
          <NavLink to='/listing?id=111108' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/5_400x.png?v=1751613399' alt='' />
          <h3>Bridle Lehenga</h3>
          </NavLink>
        </div>
        <div>
          <NavLink to='/listing?id=111112' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/1_400x.png?v=1751613399' alt='' />
          <h3>Jacket Lehengas</h3>
          </NavLink>
        </div>
        <div>
          <NavLink to='/listing?id=111106' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/3_400x.png?v=1751613399' alt='' />
          <h3>Floral Saree</h3>
          </NavLink>
        </div>
        <div>
          <NavLink to='/listing?id=111127' onClick={() => window.scrollTo(0, 0)}>
          <img src='https://www.ethnicplus.in/cdn/shop/files/4_400x.png?v=1751613399' alt='' />
          <h3>Kurtis Collection</h3>
          </NavLink>
        </div>
      </div>
    </>
  )
}

export default Tranding_Collection