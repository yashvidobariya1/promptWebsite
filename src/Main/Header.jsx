import React from "react";
import { NavLink } from "react-router-dom";
import img1 from "../image/logo.png";

const Header = () => {
  return (
    <header className="main-header">
      <div className="brand">
        <img src={img1} />
        {/* <span className="brand-mark">✧</span> */}
        The Gifing Aura
      </div>

      <nav className="nav-links" aria-label="Primary">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          HOME
        </NavLink>

        <NavLink
          to="/our-shop"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          OUR SHOP
        </NavLink>

        <NavLink
          to="/contactus"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          CONTACT US
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
