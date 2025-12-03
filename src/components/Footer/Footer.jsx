import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* Logo + Text */}
        <div className="footer-col">
          <h2 className="footer-logo">NIO</h2>
          <p>
            Driving the future of smart, sustainable, and stylish electric mobility.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>Vehicles</li>
            <li>Battery Swap</li>
            <li>Technology</li>
            <li>Community</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Help Center</li>
            <li>Charging Guide</li>
            <li>Contact Us</li>
            <li>Warranty & Service</li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul className="social">
            <li>Instagram</li>
            <li>Facebook</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NIO. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
