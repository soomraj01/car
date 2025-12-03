import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="nav-container">

        {/* LOGO */}
        <h2 className="logo">NIO</h2>

        {/* NAV LINKS */}
        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#">Home</a>
          <a href="#">Vehicles</a>
          <a href="#">Technology</a>
          <a href="#">Community</a>
          <a href="#">Contact</a>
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
