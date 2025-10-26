import React from "react";
import "./MenuSection.css";
import "./ViewButton.css";
import italianImg from "./assets/Images/italian_dish.jpg";
import pastryImg from "./assets/Images/pastry.jpg";
import coffeeImg from "./assets/Images/coffee.png"; // ✅ add this for the third card
import ViewButton from "./ViewButton";
import Title from "./Title";
const MenuSection = () => {
  const menuItems = [
    { title: "Italian dishes", image: italianImg },
    { title: "Pastry", image: pastryImg },
    { title: "Coffee", image: coffeeImg },
  ];

  return (
    <section className="menu-section">
      <Title subtitle="Explore Menu" title="Our Menu" />
      <div className="menu-container">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-card">
            <img src={item.image} alt={item.title} className="menu-image" />
            <div className="menu-overlay">
              <h3>{item.title}</h3>
              <a className="view-menu-btn">VIEW MENU</a>
            </div>
          </div>
        ))}
      </div>
      <div className="display-center">
        <ViewButton name="View Menu" />
      </div>
    </section>
  );
};

export default MenuSection;
