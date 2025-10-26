import React from "react";
import "./ContactUs.css";
import Title from "./Title";
import "./Title.css";
const ContactUs = () => {
  const data = [
    { title: "Booking Request", content: "0161 795 5502" },
    { title: "Location", content: "2 Bury Old Road,Manchester,M8 9JN" },
    {
      title: "opening Hours",
      content: "Monday to Saturday 11:00am - 11:30pm Sunday 12:00pm - 11:00pm",
    },
  ];
  return (
    <div className="contact-bg">
      <Title subtitle="Connect with us" title="Contact Us" />
      <div className="contact-content">
        {data.map((item, i) => (
          <div className="contact-card">
            <p>{item.title}</p>
            <div className="contact-contents">{item.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;
