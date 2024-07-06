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

const SendResetPasswordInstructions = () => {
  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [
    displayResetInstructionsSentPopUp,
    setDisplayResetInstructionsSentPopUp,
  ] = useState(false);

  const [
    displayRequestResetPasswordErrorPopUp,
    setDisplayRequestResetPasswordErrorPopUp,
  ] = useState(false);

  const [
    requestResetPasswordErrorMessage,
    setRequestResetPasswordErrorMessage,
  ] = useState();

  const [showLoader, setShowLoader] = useState(false);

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
      sendResetInstructions(
        email,
        setDisplayResetInstructionsSentPopUp,
        setRequestResetPasswordErrorMessage,
        setDisplayRequestResetPasswordErrorPopUp,
        setShowLoader
      );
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
        </form>
      </div>

      {displayCaptchaErrorPopUp && (
        <PopUps
          popUpTitle="Erreur de CAPTCHA"
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayResetInstructionsSentPopUp && (
        <PopUps
          popUpTitle="Instructions envoyées !"
          popUpText={
            "Si cette adresse est bien enregistrée chez nous, un email lui a été envoyé contenant les instructions pour ré-initialiser votre mot de passe."
          }
          setDisplayPopUp={setDisplayResetInstructionsSentPopUp}
        />
      )}

      {displayRequestResetPasswordErrorPopUp && (
        <PopUps
          popUpTitle="Erreur"
          popUpText={requestResetPasswordErrorMessage}
          setDisplayPopUp={setDisplayRequestResetPasswordErrorPopUp}
        />
      )}
    </>
  );
};

export default SendResetPasswordInstructions;
