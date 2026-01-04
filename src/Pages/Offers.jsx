import React from "react";
import { NavLink } from "react-router-dom";

const Offers = () => (
  <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
    <div style={{"display":"flex","width":"100%"}}>
      <NavLink to="/trending">
        <img
          src="https://www.ethnicplus.in/cdn/shop/files/PAYDAY_780x.jpg?v=1751446641"
          alt=""
          style={{"width":"80%"}}
        />
      </NavLink>
      <NavLink to="/trending">
        <img
          src="https://www.ethnicplus.in/cdn/shop/files/PAYDAY_1_780x.jpg?v=1751446969"
          alt=""
           style={{"width":"80%"}}
        />
      </NavLink>
    </div>
  </div>
);

export default Offers;
