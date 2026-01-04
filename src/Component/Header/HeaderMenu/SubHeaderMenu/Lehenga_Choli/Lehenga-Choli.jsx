import React from "react";
import "../../HeaderMenu.css";
import { NavLink } from "react-router-dom";

const Lehenga_Choli = ({ hideAllMenus }) => {
  return (
    <>
      <div className="header-submenu Lehnga-Choli">
        <div className="submenu-container">
          <ul>
            <li>
              <NavLink to="/listing?id=111107" onClick={hideAllMenus}>
                Designer Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111108" onClick={hideAllMenus}>
                Bridal Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111109" onClick={hideAllMenus}>
                Wedding Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111110" onClick={hideAllMenus}>
                Party Wear Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111111" onClick={hideAllMenus}>
                Bollywood Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111112" onClick={hideAllMenus}>
                Navratri Lehenga Choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111113" onClick={hideAllMenus}>
                Crop Top Lehengas
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111114" onClick={hideAllMenus}>
                Floral Lehenga choli
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111115" onClick={hideAllMenus}>
                Patola Lehenga Choli
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Lehenga_Choli;
