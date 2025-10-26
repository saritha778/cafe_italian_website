import React from "react";
import "./Gallery.css";
import img1 from "./assets/Images/img1.png";
import img2 from "./assets/Images/img2.png";
import img3 from "./assets/Images/platter.png";
import img4 from "./assets/Images/Baklava.png";
import img5 from "./assets/Images/img5.png";
import img6 from "./assets/Images/img6.png";

const Gallery = () => {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <section className="gallery">
      {images.map((src, index) => (
        <div key={index} className="gallery-item">
          <img src={src} alt={`Gallery ${index + 1}`} />
        </div>
      ))}
    </section>
  );
};

export default Gallery;
