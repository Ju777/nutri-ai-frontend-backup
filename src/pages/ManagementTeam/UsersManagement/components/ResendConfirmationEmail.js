import React, { useEffect, useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../../../utils/functions/functionsForFormsInputsManagement";
import { resendConfirmationEmail } from "../../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Loader from "../../../../shared/Loader/Loader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { useNavigate } from "react-router-dom";

const ResendConfirmationEmail = () => {
  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [showLoader, setShowLoader] = useState(false);

  const [displayEmailSentPopUp, setDisplayEmailSentPopUp] = useState(false);

  const [emailSentErrorMessage, setEmailSentErrorMessage] = useState(null);

  const [displayEmailSentErrorPopUp, setDisplayEmailSentErrorPopUp] =
    useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    setShowLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      setShowLoader(false);
    }

    if (isCaptchaValid(captchaFromInput, captcha)) {
      resendConfirmationEmail(
        email,
        setDisplayEmailSentPopUp,
        setEmailSentErrorMessage,
        setDisplayEmailSentErrorPopUp,
        setShowLoader
      );
    }
  };

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  return (
    <>
      <div className="form-container">
        <form onSubmit={(e) => handleSubmit(e)}>
          <div className="form-title-container">
            <h1>Où renvoyer l'email de confirmation d'inscription ?</h1>
            <h2>Merci d'indiquer l'adresse utilisée pour l'inscription.</h2>
          </div>
          <div>
            <div>
              <label>email</label>
            </div>
            <div>
              <input
                type="email"
                name="email"
                className="text-input"
                required
              />
            </div>
          </div>

          <div>
            <div>
              <label>CAPTCHA / {captcha}</label>
            </div>
            <div>
              <input
                type="text"
                name="captcha"
                className="text-input"
                required
              />
            </div>
          </div>

          {showLoader ? (
            <Loader />
          ) : (
            <div>
              <button type="submit">
                <IoIosCheckmarkCircle className="icon-ok-button-container" />
              </button>
            </div>
          )}
        </form>
      </div>

      {displayCaptchaErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayEmailSentPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Email envoyé !</div>
            <div id="pop-up-text-container">
              S'il n'apparaît pas dans la boîte de réception de l'utilisateur,
              lui rappeler de vérifier ses messages indésirables..
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayEmailSentPopUp(false);
                  navigate("/management-team/users");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {displayEmailSentErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de l'envoi"
          popUpText={emailSentErrorMessage}
          setDisplayPopUp={setDisplayEmailSentErrorPopUp}
        />
      )}
    </>
  );
};

export default ResendConfirmationEmail;
