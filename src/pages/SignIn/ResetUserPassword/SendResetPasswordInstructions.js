import React, { useEffect, useState } from "react";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../../utils/functions/functionsForFormsInputsManagement";
import { sendResetInstructions } from "../../../utils/functions/functionsForResetUserPassword";
// import Loader from "../../../shared/Loader/Loader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { useNavigate } from "react-router-dom";
import ModalLoader from "../../../shared/Loader/ModalLoader";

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

  // const [showLoader, setShowLoader] = useState(false);
  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    setDisplayLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      setDisplayLoader(false);
    }

    isCaptchaValid(captchaFromInput, captcha) &&
      sendResetInstructions(
        email,
        setDisplayResetInstructionsSentPopUp,
        setRequestResetPasswordErrorMessage,
        setDisplayRequestResetPasswordErrorPopUp,
        setDisplayLoader
      );
  };

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <>
          <div className="form-container">
            <form onSubmit={handleSubmit}>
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

              {/* {showLoader ? (
                <Loader />
              ) : ( */}
              <div>
                <button type="submit">
                  <IoIosCheckmarkCircle className="icon-ok-button-container" />
                </button>
              </div>
              {/* )} */}
            </form>
          </div>
        </>
      )}

      {displayCaptchaErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de CAPTCHA"
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayRequestResetPasswordErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={requestResetPasswordErrorMessage}
          setDisplayPopUp={setDisplayRequestResetPasswordErrorPopUp}
        />
      )}

      {displayResetInstructionsSentPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Instructions envoyées !</div>
            <div id="pop-up-text-container">
              Si cette adresse est bien enregistrée chez nous, un email lui a
              été envoyé contenant les instructions pour réinitialiser votre mot
              de passe.
            </div>

            <div>
              <IoIosCloseCircle
                className="icon-close-button-container"
                onClick={() => {
                  setDisplayResetInstructionsSentPopUp(false);
                  navigate("/login");
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SendResetPasswordInstructions;
