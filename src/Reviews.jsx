import React from "react";
import "./Reviews.css";
import Title from "./Title";
import "./Title.css";
import Anna from "./assets/Images/Anna.jpg";
import Tom from "./assets/Images/Tom.jpg";
import Mery from "./assets/Images/Mery.jpg";
import { FaStar } from "react-icons/fa";
const Reviews = () => {
  const data = [
    {
      name: "Anna Mathew",
      img: Anna,
      content:
        "Bavette delivers an unforgettable steak experience! The food, service, and ambiance are second to none. We will definitely be coming back We booked private dining for our",
    },
    {
      name: "Gerrin Tom",
      img: Tom,
      content:
        "We booked private dining for our anniversary, and everything was perfect. The steak was melt-in-your-mouth delicious, and the staff was amazing!",
    },
    {
      name: "Mery Elza",
      img: Mery,
      content:
        "Best steak I’ve ever had! The quality of the meat was outstanding, and the truffle fries were to die for. Highly recommend!",
    },
  ];
  return (
    <div className="review-bg">
      <div className="center">
        <Title subtitle="Reviews" title="Hear Our Guests" />
      </div>

      <div className="review-content">
        {data.map((item, i) => (
          <div className="review-card">
            <div className="profile">
              <img src={item.img} alt="" />
              <div className="profile-content">
                <h1>{item.name}</h1>
                <span>one day ago</span>
              </div>
            </div>
            <div className="mt">
              <FaStar className="icons-color" />
              <FaStar className="icons-color" />
              <FaStar className="icons-color" />
              <FaStar className="icons-color" />
              <FaStar className="icons-color" />
            </div>
            <div className="review-contents">{item.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
