import React from "react";
import Food from "./assets/Images/Food.png";
import Kebab from "./assets/Images/Kebab.png";
import Baklava from "./assets/Images/Baklava.png";
import Platter from "./assets/Images/platter.png";

import Title from "./Title";
import "./Title.css";
import "./Highlights.css";
const Highlights = () => {
  const expItems = [
    {
      title: "Adana kebab",
      price: 10,
      image: Food,
    },
    {
      title: "Meze Platter",
      price: 20,
      image: Platter,
    },
    {
      title: "Baklava",
      price: 30,
      image: Baklava,
    },
    {
      title: "Kebab Platter",
      price: 30,
      image: Kebab,
    },
  ];
  return (
    <section className="high-section">
      <Title subtitle="our top pick in this month" title="Monthly Highlights" />
      <div className="product-row">
        {expItems.map((item, i) => (
          <div key={i} className="product">
            <img src={item.image} alt="" />
            <div className="name">{item.title}</div>
            <div className="price">
              <span>$ </span>
              {item.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Highlights;
