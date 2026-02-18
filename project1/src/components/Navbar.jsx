import React from "react";
import "../index.css";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Food App</h2>

      <ul className="nav-list">
        <li>Home</li>
        <li>Menu</li>
        <li>Contact</li>
        <li><button className="login-btn">Login</button></li>
      </ul>
    </div>
  );
}

export default Navbar;
