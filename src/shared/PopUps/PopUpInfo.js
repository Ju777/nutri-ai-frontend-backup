import React from "react";
import { IoIosCloseCircle } from "react-icons/io";
import CGU from "../../pages/Policies/CGU";
import PrivacyPolicy from "../../pages/Policies/PrivacyPolicy";
import CookiesPolicy from "../../pages/Policies/CookiesPolicy";
import CGV from "../../pages/Policies/CGV";

const PopUpInfo = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  return (
    <>
      <div id="pop-up-modal-container">
        <div id="pop-up-container">
          <div id="pop-up-title-container">{popUpTitle}</div>

          <div id="pop-up-text-container">
            {popUpText}

            {popUpTitle === "Conditions générales" && <CGU />}
            {popUpTitle === "Politique de confidentialité" && <PrivacyPolicy />}
            {popUpTitle === "Politique d’utilisation des cookies" && (
              <CookiesPolicy />
            )}
            {popUpTitle === "Conditions générales de vente" && <CGV />}
          </div>

          <IoIosCloseCircle
            className="icon-close-button-container"
            onClick={() => setDisplayPopUp(false)}
          />
        </div>
      </div>
    </>
  );
};

export default PopUpInfo;
