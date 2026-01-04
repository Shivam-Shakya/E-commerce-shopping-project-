import React from "react";
import "../../HeaderMenu.css";
import { NavLink } from "react-router-dom";

const Salwar_Kameez = ({ hideAllMenus }) => {
  return (
    <>
      <div className="header-submenu Salwar-Kameez">
        <div className="submenu-container">
          <ul>
            <li>
              <NavLink to="/listing?id=111116" onClick={hideAllMenus}>
                Sharara Suits
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111117" onClick={hideAllMenus}>
                Palazzo Suits
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111118" onClick={hideAllMenus}>
                Anarakali suits
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111119" onClick={hideAllMenus}>
                Pant Salwar Suits
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111120" onClick={hideAllMenus}>
                Straight Suits
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111121" onClick={hideAllMenus}>
                Designer Suits
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Salwar_Kameez;
