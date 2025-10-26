import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="nav-info">
          <span>📍 2 Bury Old Road, Manchester, M8 9JN</span>
          <span>🕒 Mon-Sat 11am - 11:30pm, Sun 12pm - 11pm</span>
          <span>📞 0161 795 5502</span>
          <span>✉️ reservations@istanbulrestaurantmanchester.co.uk</span>
        </div>
      </div>

      <nav className="navbar-main">
        <div className="logo">
          Cafe <span>Italia</span>
        </div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button className="book-btn">Book Table →</button>
      </nav>
    </header>
  );
};

export default Navbar;
