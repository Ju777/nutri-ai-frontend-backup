import React from "react";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import Cgu from "../../pages/Policies/Cgu";
import PrivacyPolicy from "../../pages/Policies/PrivacyPolicy";
import CookiesPolicy from "../../pages/Policies/CookiesPolicy";
import Cgv from "../../pages/Policies/Cgv";
import LegalMentions from "../../pages/Policies/LegalMentions";
import PropTypes from "prop-types";

const PopUpAction = ({ popUpTitle, popUpText, setDisplayPopUp, action }) => {
  return (
    <div id="pop-up-modal-container">
      <div id="pop-up-container">
        <div id="pop-up-title-container">{popUpTitle}</div>

        <div id="pop-up-text-container">
          {popUpText}

          {popUpTitle === "Conditions générales d'utilisation" && <Cgu />}
          {popUpTitle === "Politique de confidentialité" && <PrivacyPolicy />}
          {popUpTitle === "Politique d’utilisation des cookies" && (
            <CookiesPolicy />
          )}
          {popUpTitle === "Conditions générales de vente" && <Cgv />}
          {popUpTitle === "Mentions légales" && <LegalMentions />}
        </div>

        <IoIosCheckmarkCircle
          className="icon-ok-button-container"
          onClick={() => action()}
        />

        <IoIosCloseCircle
          className="icon-close-button-container"
          onClick={() => setDisplayPopUp(false)}
        />
      </div>
    </div>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
PopUpAction.propTypes = {
  popUpTitle: PropTypes.func.isRequired,
  popUpText: PropTypes.func.isRequired,
  setDisplayPopUp: PropTypes.func.isRequired,
  action: PropTypes.func.isRequired,
};

export default PopUpAction;
