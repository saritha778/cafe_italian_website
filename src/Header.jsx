import React from "react";
import "./Header.css";
import cafeVideo from "./assets/Images/video.mp4";
import { SlLocationPin } from "react-icons/sl";
import { FaRegClock } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import logo from "./assets/Images/logo.png";
import ViewButton from "./ViewButton";

const Header = () => {
  return (
    <header className="hero">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={cafeVideo} type="video/mp4" />
      </video>

      <div className="overlay"></div>

      <div className="header-top">
        <div className="topbar">
          <div className="topbar-left">
            <span>
              <SlLocationPin className="header-icon" /> 2 Bury Old Road,
              Manchester, M8 9JN
            </span>
            <span>
              <FaRegClock className="header-icon" /> Mon-Sat 11am - 11:30pm, Sun
              12pm - 11pm
            </span>
          </div>
          <div className="topbar-right">
            <span>
              <IoCallOutline className="header-icon" /> 0161 795 5502
            </span>
            <span>
              <MdOutlineMail className="header-icon" />
              reservations@istanbulrestaurantmanchester.co.uk
            </span>
          </div>
        </div>

        <nav className="navbar">
          <ul className="nav-links">
            <li>Home</li>
            <li>Menu</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
          <img src={logo} alt="Cafe Italia Logo" className="header-logo" />
          <ViewButton name="Book Table" />
        </nav>
      </div>

      <div className="hero-content">
        <h1>
          Welcome To <br /> Cafe Italia
        </h1>
        <ViewButton name="View Menu" />
      </div>
    </header>
  );
};

export default Header;
