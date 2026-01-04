import React, { useState } from 'react';
import './HeaderMenu.css';
import Sarees from './SubHeaderMenu/Sarees/Sarees';
import Dresses from './SubHeaderMenu/Dresses/Dresses';
import Lehenga_Choli from './SubHeaderMenu/Lehenga_Choli/Lehenga-Choli';
import Salwar_Kameez from './SubHeaderMenu/Salwar_Kameez/Salwar_Kameez';
import Gowns from './SubHeaderMenu/Gowns/Gowns';
import { NavLink } from 'react-router-dom';

const HeaderMenu = () => {
  const [sareesMenu,setSareesMenu] = useState(false);
  const [dressMenu,setDressMenu] = useState(false);
  const [gownsMenu,setGownsMenu] = useState(false);
  const [lehengaMenu,setLehengaMenu] = useState(false);
  const [kameezMenu,setKameezMenu] = useState(false);

  const hideAllMenus = () => {
    setSareesMenu(false);
    setDressMenu(false);
    setGownsMenu(false);
    setLehengaMenu(false);
    setKameezMenu(false);
  };

  return (
    <>
    <div className='header-menu'>
        <ul>
            <li><NavLink onClick={hideAllMenus}>Bestsellers</NavLink></li>
            <li><NavLink onClick={() => setSareesMenu(!sareesMenu)}>Sarees</NavLink>{sareesMenu === true ? <Sarees hideAllMenus={hideAllMenus} /> : <></>}</li>
            <li><NavLink onClick={() => setLehengaMenu(!lehengaMenu)}>Lehenga Choli</NavLink>{lehengaMenu === true && <Lehenga_Choli hideAllMenus={hideAllMenus} />}</li>
            <li><NavLink onClick={() => setKameezMenu(!kameezMenu)}>Salwar Kameez</NavLink>{kameezMenu === true && <Salwar_Kameez hideAllMenus={hideAllMenus} />}</li>
            <li><NavLink onClick={() => setGownsMenu(!gownsMenu)}>Gowns</NavLink>{gownsMenu === true && <Gowns hideAllMenus={hideAllMenus} />}</li>
            <li><NavLink onClick={() => setDressMenu(!dressMenu)}>Dresses</NavLink>{dressMenu === true && <Dresses hideAllMenus={hideAllMenus} />}</li>
            <li><NavLink onClick={hideAllMenus}>Wedding Special</NavLink></li>
            <li><NavLink onClick={hideAllMenus}>Navratri Special</NavLink></li>
            <li><NavLink onClick={hideAllMenus}>On Sale</NavLink></li>
            <li><NavLink onClick={hideAllMenus}>Offers</NavLink></li>
            <li><NavLink onClick={hideAllMenus}>Insta Shop</NavLink></li>
        </ul>
    </div>
    </>
  )
}

export default HeaderMenu