import React from "react";
import Food from "./assets/Images/Food.png";
import Drinks from "./assets/Images/Drinks.png";
import Atmosphere from "./assets/Images/Atmosphere.png";
import Title from "./Title";
import "./Title.css";
import "./Experience.css";
const Experience = () => {
  const expItems = [
    {
      title: "Food",
      content:
        "Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our ",
      image: Food,
    },
    {
      title: "Drinks",
      content:
        "Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our ",
      image: Drinks,
    },
    {
      title: "Atmosphere",
      content:
        "Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our ",
      image: Atmosphere,
    },
  ];
  return (
    <section className="experience-section">
      <Title
        subtitle="we offer"
        title="Unforgettable"
        title2="dining experience"
      />
      <div className="experience-container">
        {expItems.map((item, i) => (
          <div key={i} className="experience-card">
            <img src={item.image} alt="" className="img" />
            <div className="content-card">
              <h1 className="content-title">{item.title}</h1>
              <span className="content-subtitle">{item.content}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
