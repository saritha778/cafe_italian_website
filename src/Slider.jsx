// File: src/components/Specials.jsx
import React, { useState } from "react";
import "./Slider.css";
import img1 from "./assets/Images/Slider.png";
import img2 from "./assets/Images/Slider2.png";
const items = [
  {
    id: 1,
    title: "Classic\nRibeye Steak",
    price: "€30",
    img: img1,
  },
  {
    id: 2,
    title: "Smoky\nGrilled Steak",
    price: "€28",
    img: img2,
  },
  {
    id: 3,
    title: "Truffle\nButter Steak",
    price: "€35",
    img: img1,
  },
];

export default function Specials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section className="specials-root">
      <header className="specials-header">
        <div className="small">OUR MENU</div>
        <h1 className="headline">
          <span className="light">Our</span>{" "}
          <span className="gold">Specials</span>
        </h1>
      </header>

      <div className="carousel-wrapper">
        {/* left faded plate */}
        <img
          src={items[(index - 1 + items.length) % items.length].img}
          alt="left plate"
          className="side-plate left"
        />

        {/* center card */}
        <div className="card-arch">
          <div className="card-image-wrap">
            <img
              src={items[index].img}
              alt={items[index].title}
              className="plate-img"
            />
            <div className="price-badge" aria-hidden>
              <span>{items[index].price}</span>
            </div>
          </div>

          <div className="card-content">
            <h2 className="dish-title">
              {items[index].title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </h2>

            <div className="nav-buttons">
              <button
                className="circle-btn"
                onClick={prev}
                aria-label="previous"
              >
                ←
              </button>
              <button className="circle-btn" onClick={next} aria-label="next">
                →
              </button>
            </div>
          </div>
        </div>

        {/* right faded plate */}
        <img
          src={items[(index + 1) % items.length].img}
          alt="right plate"
          className="side-plate right"
        />
      </div>
    </section>
  );
}

/*
  Notes:
  - Placeholders: add placeholder images to public/images/placeholder-plate-1.jpg etc.
  - This component imports 5 separate css files found at src/styles/*.css
*/

/* File: src/styles/layout.css */
