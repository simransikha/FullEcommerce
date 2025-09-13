import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [latestOpen, setLatestOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 680);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="header-section">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <NavLink to="/">
            <h1>Estore</h1>
          </NavLink>
        </div>

        {/* Hamburger */}
        {isMobile && (
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        )}

        {/* Nav Links */}
        <div className={`nav-links ${isMobile && menuOpen ? "open" : ""}`}>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/category">Category</NavLink></li>

            {/* Latest */}
            <li className="latest-dropdown-container">
              <span className="latest-dropdown">Latest</span>
              {isMobile && (
                <button
                  className="dropdown-toggle"
                  onClick={() => setLatestOpen(!latestOpen)}
                >
                  {latestOpen ? "-" : "+"}
                </button>
              )}
              <ul className={`latest-dropdown-li ${isMobile && latestOpen ? "show" : ""}`}>
                <li><NavLink to="/latest/product-details">Product Details</NavLink></li>
                <li><NavLink to="/latest/product-list">Product List</NavLink></li>
              </ul>
            </li>

            <li><NavLink to="/contact">Contact</NavLink></li>

            {/* Pages */}
            <li className="page-dropdown-container">
              <span className="page-dropdown">Pages</span>
              {isMobile && (
                <button
                  className="dropdown-toggle"
                  onClick={() => setPagesOpen(!pagesOpen)}
                >
                  {pagesOpen ? "-" : "+"}
                </button>
              )}
              <ul className={`page-dropdown-li ${isMobile && pagesOpen ? "show" : ""}`}>
                <li><NavLink to="/login">Login</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/product-checkout">Checkout</NavLink></li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Icons */}
        <div className="header-icons">
          <div className="icon-heart">
            <i className="fa-regular fa-heart"></i>
            <div className="item-count">1</div>
          </div>
          <div className="icon-cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <div className="item-count">2</div>
          </div>
          <button className="login-btn">Login</button>
        </div>
      </div>
    </section>
  );
};

export default Header;
