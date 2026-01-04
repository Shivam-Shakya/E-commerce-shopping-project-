import React from "react";
import "../../HeaderMenu.css";
import { NavLink } from "react-router-dom";

const Gowns = ({ hideAllMenus }) => {
  return (
    <>
      <div className="header-submenu Gowns">
        <div className="submenu-container">
          <ul>
            <li>
              <NavLink to="/listing?id=111122" onClick={hideAllMenus}>
                Wedding Gown
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111123" onClick={hideAllMenus}>
                Party Gown
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111124" onClick={hideAllMenus}>
                Reception Gown
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111125" onClick={hideAllMenus}>
                Festival Gown
              </NavLink>
            </li>
            <li>
              <NavLink to="/listing?id=111126" onClick={hideAllMenus}>
                Engagement Gown
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Gowns;
