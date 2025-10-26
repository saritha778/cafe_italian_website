import React from "react";
import Header from "./Header";
import MenuSection from "./MenuSection";
import "./App.css";
import Experience from "./Experience";
import Highlights from "./Highlights";
import Booking from "./Booking";
import Gallery from "./Gallery";
import ContactUs from "./ContactUs";
import Footer from "./Footer";
import Slider from "./Slider";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import Reviews from "./Reviews";
const App = () => {
  return (
    <div className="body">
      <Header />

      <MenuSection />
      <Experience />
      <Highlights />
      <Booking />
      <Slider />
      <Gallery />
      <Reviews />
      <ContactUs />
      <Footer />
    </div>
  );
};

export default App;
