import React from "react";
import { IoIosCloseCircle } from "react-icons/io";
import CGU from "../../pages/Policies/CGU";
import PrivacyPolicy from "../../pages/Policies/PrivacyPolicy";
import CookiesPolicy from "../../pages/Policies/CookiesPolicy";
import CGV from "../../pages/Policies/CGV";
import LegalMentions from "../../pages/Policies/LegalMentions";

const PopUpInfo = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  return (
    <>
      <div id="pop-up-modal-container">
        <div id="pop-up-container">
          <div id="pop-up-title-container">{popUpTitle}</div>

          <div id="pop-up-text-container">
            {popUpText}

            {popUpTitle === "Conditions générales d'utilisation" && <CGU />}
            {popUpTitle === "Politique de confidentialité" && <PrivacyPolicy />}
            {popUpTitle === "Politique d’utilisation des cookies" && (
              <CookiesPolicy />
            )}
            {popUpTitle === "Conditions générales de vente" && <CGV />}
            {popUpTitle === "Mentions légales" && <LegalMentions />}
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
