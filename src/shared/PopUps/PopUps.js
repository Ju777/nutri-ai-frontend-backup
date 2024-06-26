import React from "react";
import { IoIosCloseCircle } from "react-icons/io";

const PopUps = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  return (
    <>
      <div id="pop-up-modal-container">
        <div id="pop-up-container">
          <div id="pop-up-title-container">{popUpTitle}</div>
          <div id="pop-up-text-container">{popUpText}</div>

          <IoIosCloseCircle
            className="icon-close-button-container"
            onClick={() => setDisplayPopUp(false)}
          />
        </div>
      </div>
    </>
  );
};

export default PopUps;
