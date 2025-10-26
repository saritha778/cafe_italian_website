import React from "react";
import "./HeroSection.css";
import cafeVideo from "./assets/Images/video.mp4";

const HeroSection = () => {
  return (
    <section className="hero">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={cafeVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay">
        <h1>
          Welcome To <br /> <span>Cafe Italia</span>
        </h1>
        <button className="view-btn">View Menu →</button>
      </div>
    </section>
  );
};

export default HeroSection;
