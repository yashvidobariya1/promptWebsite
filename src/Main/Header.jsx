import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import img1 from "../image/logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="main-header">
      <div className="brand">
        <img src={img1} alt="The Gifting Aura Logo" />
        The Gifing Aura
      </div>

      {/* Hamburger Menu Icon */}
      <button
        className={`hamburger-menu ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}></div>
      )}

      {/* Navigation Links */}
      <nav
        className={`nav-links ${menuOpen ? "mobile-open" : ""}`}
        aria-label="Primary"
      >
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
          onClick={closeMenu}
        >
          HOME
        </NavLink>

        <NavLink
          to="/our-shop"
          className={({ isActive }) => (isActive ? "active" : "")}
          onClick={closeMenu}
        >
          OUR SHOP
        </NavLink>

        <NavLink
          to="/contactus"
          className={({ isActive }) => (isActive ? "active" : "")}
          onClick={closeMenu}
        >
          CONTACT US
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
