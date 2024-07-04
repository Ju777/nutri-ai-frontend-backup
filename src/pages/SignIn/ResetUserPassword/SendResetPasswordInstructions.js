import React, { useEffect, useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import ClipLoader from "react-spinners/ClipLoader";
import PopUps from "../../../shared/PopUps/PopUps";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../../utils/functions/functionsForFormsInputsManagement";
import { sendResetInstructions } from "../../../utils/functions/functionsForResetUserPassword";
import { useNavigate } from "react-router-dom";

const SendResetPasswordInstructions = () => {
  const [
    displayRequestResetPasswordErrorPopUp,
    setDisplayRequestResetPasswordErrorPopUp, // A utiliser en mettant à jour la fonction
  ] = useState(false);                        // sendResetInstructions pour faire apparaître / disparaître les pop-ups.
                                              // à la place des "alert" déjà codées.
  const [
    requestResetPasswordErrorMessage,
    setRequestResetPasswordErrorMessage,
  ] = useState();

  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [showLoader, setShowLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    setShowLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      setShowLoader(false);
    }

    isCaptchaValid(captchaFromInput, captcha) &&
      sendResetInstructions(email, navigate);
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={(e) => handleSubmit(e)}>
          <div className="title-container">
            <h1>RÉINITIALISATION DE MOT DE PASSE</h1>
            <h2>Vous recevrez les instructions par email.</h2>
          </div>
          <div>
            <div>
              <label>votre email</label>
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

          {displayRequestResetPasswordErrorPopUp && (
            <PopUps
              popUpTitle="Erreur lors de la demande de réinitialisation de mot de passe."
              popUpText={
                requestResetPasswordErrorMessage +
                " - Contactez l'assistance si le problème persiste."
              }
              setDisplayPopUp={displayRequestResetPasswordErrorPopUp}
            />
          )}

          {displayCaptchaErrorPopUp && (
            <PopUps
              popUpTitle="Erreur de CAPTCHA."
              popUpText={`Vous devez saisir : ${captcha}`}
              setDisplayPopUp={setDisplayCaptchaErrorPopUp}
            />
          )}
        </form>
      </div>
    </>
  );
};

export default SendResetPasswordInstructions;
