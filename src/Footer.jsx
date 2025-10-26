import React from "react";
import Logo from "./assets/Images/logo.png";
import { FaInstagram } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { LiaDiscord } from "react-icons/lia";
import { BsFacebook } from "react-icons/bs";
import "./Footer.css";
const Footer = () => {
  return (
    <div className="footer-section">
      <div className="logo">
        <img src={Logo} alt="" className="logo-img" />
      </div>
      <ul className="navigtion">
        <li>Home</li>
        <li>Menu</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="icons-container">
        <FaInstagram />
        <LiaDiscord />
        <FaGoogle />
        <BsFacebook />
      </div>
      <p>
        © 2024 Istanbul Restaurant Manchester. All Rights Reserved |
        <span className="span-color">Powered By Foodo</span>
      </p>
    </div>
  );
};

export default Footer;
