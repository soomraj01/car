import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="nav-container">

        {/* LOGO */}
        <h2 className="logo">CAR</h2>

        {/* NAV LINKS */}
        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#vehicles" onClick={closeMenu}>Vehicles</a>
          <a href="#technology" onClick={closeMenu}>Technology</a>
          <a href="#community" onClick={closeMenu}>Community</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        {/* CTA BUTTON */}
        <button className="nav-btn">Explore</button>

        {/* HAMBURGER ICON */}
        <div 
          className="hamburger" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
};

export default Header;
