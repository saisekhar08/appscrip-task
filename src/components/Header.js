import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">🛒 ShopZone</div>
      <nav className="nav">
        <a href="/">Home</a>
        <a href="/">Products</a>
        <a href="/">Contact</a>
      </nav>
      <input
        className="search"
        type="text"
        placeholder="Search products..."
      />
    </header>
  );
};

export default Header;
