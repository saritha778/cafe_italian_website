import React from "react";
import "./Title.css";
const Title = (props) => {
  return (
    <div className="">
      <p className="subtitle">{props.subtitle}</p>

      {props.title2 ? (
        <div>
          <h1 className="title">
            {props.title}
            <br></br>
            {props.title2}
          </h1>
        </div>
      ) : (
        <h1 className="title">{props.title}</h1>
      )}
    </div>
  );
};

export default Title;
