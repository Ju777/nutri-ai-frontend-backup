import React, { useEffect, useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import ClipLoader from "react-spinners/ClipLoader";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../../utils/functions/functionsForFormsInputsManagement";
import PopUps from "../../../shared/PopUps/PopUps";
import { resendConfirmationEmail } from "../../../utils/functions/functionsForSessionManagement";

const ResendConfirmationEmail = () => {
  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [showLoader, setShowLoader] = useState(false);

  const [displayEmailSentPopUp, setDisplayEmailSentPopUp] = useState(false);

  const [emailSentErrorMessage, setEmailSentErrorMessage] = useState(false);

  const [displayEmailSentErrorPopUp, setDisplayEmailSentErrorPopUp] =
    useState(false);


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
            <h2>Merci d'indique l'adresse utilisée pour vous inscrire.</h2>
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
            <ClipLoader
              color={"#FFFFFF"}
              loading={true}
              // cssOverride={override}
              size={35}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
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
        <PopUps
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayEmailSentPopUp && (
        <PopUps
          popUpTitle="Email envoyé !"
          popUpText={
            "Rendez-vous dans votre boîte de réception pour confirmer votre inscription."
          }
          setDisplayPopUp={setDisplayEmailSentPopUp}
        />
      )}

      {displayEmailSentErrorPopUp && (
        <PopUps
          popUpTitle="Erreur lors de l'envoi"
          popUpText={emailSentErrorMessage}
          setDisplayPopUp={setDisplayEmailSentErrorPopUp}
        />
      )}
    </>
  );
};

export default ResendConfirmationEmail;
