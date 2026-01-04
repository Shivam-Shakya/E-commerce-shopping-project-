import React from 'react'
import '../../HeaderMenu.css';
import { NavLink } from 'react-router-dom';


const Dresses = ({ hideAllMenus }) => {
  return (
    <>
      <div className='header-submenu'> 
                <ul>
                    <li><NavLink to='/listing?id=111127' onClick={hideAllMenus}>Kurtis</NavLink></li>
                    <hr className='hr-line' />
                    <li><NavLink to='/listing?id=111128' onClick={hideAllMenus}>Co-Ords Set</NavLink></li>
                </ul>
            </div>
    </>
  )
}

export default Dresses