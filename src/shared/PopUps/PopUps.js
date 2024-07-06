import React from "react";
import { IoIosCloseCircle } from "react-icons/io";
import CGU from "../../pages/Policies/CGU";
import PrivacyPolicy from "../../pages/Policies/PrivacyPolicy";
import CookiesPolicy from "../../pages/Policies/CookiesPolicy";
import { PiSignInBold } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const PopUps = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  const navigate = useNavigate();
  return (
    <>
      <div id="pop-up-modal-container">
        <div id="pop-up-container">
          <div id="pop-up-title-container">{popUpTitle}</div>
          <div id="pop-up-text-container">
            {popUpText}

            {(popUpTitle === "Confirmation d'inscription" ||
              popUpTitle === "Email envoyé !") && (
              <>
                <div>
                  <button
                    onClick={() => {
                      setDisplayPopUp(false);
                      navigate("/sign-up/resend-confirmation-email");
                    }}
                    className="font-dark-blue1 background-color-red"
                  >
                    Je n'ai pas reçu l'email
                  </button>
                </div>
              </>
            )}

            {popUpTitle === "Conditions générales" && <CGU />}
            {popUpTitle === "Politique de confidentialité" && <PrivacyPolicy />}
            {popUpTitle === "Politique d’utilisation des cookies" && (
              <CookiesPolicy />
            )}
          </div>

          {popUpTitle === "Accès non autorisé" ? (
            <>
              {" "}
              <PiSignInBold
                className="icon-login-button-container"
                onClick={() => navigate("/login")}
              />
            </>
          ) : (
            <>
              {" "}
              <IoIosCloseCircle
                className="icon-close-button-container"
                onClick={() => setDisplayPopUp(false)}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default PopUps;
