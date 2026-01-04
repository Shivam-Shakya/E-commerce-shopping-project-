import React from "react";
import "../../HeaderMenu.css";
import { NavLink } from "react-router-dom";

const Sarees = ({ hideAllMenus }) => {
  return (
    <>
      <div className="header-submenu">
        <div className="submenu-container">
          <ul>
            <li>
              <NavLink to="/listing?id=111101" onClick={hideAllMenus}>
                Party Wear Sarees
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111102" onClick={hideAllMenus}>
                Banarasi Sarees
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111103" onClick={hideAllMenus}>
                Bridal Saree
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111104" onClick={hideAllMenus}>
                Festival Saree
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111105" onClick={hideAllMenus}>
                Casual Sarees
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111106" onClick={hideAllMenus}>
                Wedding Sarees
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sarees;
