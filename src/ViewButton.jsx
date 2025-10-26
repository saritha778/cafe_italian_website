import React from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import "./ViewButton.css";
const ViewButton = (props) => {
  return (
    <div>
      <button className="viewBtn">
        {props.name}
        <span>
          <MdOutlineArrowRightAlt className="arrow" />
        </span>
      </button>
    </div>
  );
};

export default ViewButton;
