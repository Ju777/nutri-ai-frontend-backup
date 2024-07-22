import React, { useEffect, useState } from "react";
import {
  cleanInput,
  doPasswordsMatch,
  generateCaptcha,
  isCaptchaValid,
  isPasswordSecure,
} from "../../../utils/functions/functionsForFormsInputsManagement";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "../../../utils/functions/functionsForResetUserPassword";
// import Loader from "../../../shared/Loader/Loader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../../shared/Loader/ModalLoader";

const ResetPasswordForm = () => {
  const token = useParams().token;
  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  // const [showLoader, setShowLoader] = useState(false);

  const [
    displayPasswordsAreDifferentPopUp,
    setDisplayPasswordsAreDifferentPopUp,
  ] = useState(false);

  const [displayIsPasswordSecurePopUp, setDisplayIsPasswordSecurePopUp] =
    useState(false);

  const [
    displayPasswordResetSuccessfullPopUp,
    setDisplayPasswordResetSuccessfullPopUp,
  ] = useState(false);

  const [passwordResetErrorMessage, setPasswordResetErrorMessage] =
    useState(null);

  const [displayPasswordResetErrorPopUp, setDisplayPasswordResetErrorPopUp] =
    useState(false);

  const navigate = useNavigate();

  const [display, setDisplayLoader] = useState(false);

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    setDisplayLoader(true);

    const password = cleanInput(e.target.password.value);
    const confirmedPassword = cleanInput(e.target.confirmed.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    // setShowLoader(true);

    if (!doPasswordsMatch(password, confirmedPassword)) {
      setDisplayPasswordsAreDifferentPopUp(true);
      // setShowLoader(false);
      setDisplayLoader(false);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      !isPasswordSecure(password)
    ) {
      setDisplayIsPasswordSecurePopUp(true);
      // setShowLoader(false);
      setDisplayLoader(false);
    }

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      // setShowLoader(false);
      setDisplayLoader(false);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      isPasswordSecure(password) &&
      isCaptchaValid(captchaFromInput, captcha)
    ) {
      resetPassword(
        token,
        password,
        setDisplayPasswordResetSuccessfullPopUp,
        setPasswordResetErrorMessage,
        setDisplayPasswordResetErrorPopUp,
        setDisplayLoader
      );
    }
  };

  return (
    <>
      {display ? (
        <ModalLoader />
      ) : (
        <>
          <div className="form-container">
            <form onSubmit={handleSubmit}>
              <div className="title-container">
                <h1>NOUVEAU MOT DE PASSE</h1>
                {/* <h2>Vous recevrez les instructions par email.</h2> */}
              </div>
              <div>
                <div>
                  <label>nouveau mot de passe</label>
                </div>
                <div>
                  <input
                    type="password"
                    name="password"
                    className="text-input"
                    required
                  />
                </div>
              </div>

              <div>
                <div>
                  <label>confirmer le mot de passe</label>
                </div>
                <div>
                  <input
                    type="password"
                    name="confirmed"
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
{/* 
              {showLoader ? (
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

      {displayPasswordsAreDifferentPopUp && (
        <PopUpInfo
          popUpTitle="Erreur sur les mots de passe"
          popUpText="Les mots de passe saisis ne correspondent pas."
          setDisplayPopUp={setDisplayPasswordsAreDifferentPopUp}
        />
      )}

      {displayIsPasswordSecurePopUp && (
        <PopUpInfo
          popUpTitle="Erreur sur le mot de passe"
          popUpText="La sécurité de votre mot de passe est insuffisante. Il doit contenir au minimum 12 signes mélangeant des majuscules, des minuscules, des chiffres et des caractères spéciaux parmi ! @ # $ % ^ & * ."
          setDisplayPopUp={setDisplayIsPasswordSecurePopUp}
        />
      )}

      {displayCaptchaErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayPasswordResetErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={passwordResetErrorMessage}
          setDisplayPopUp={setDisplayPasswordResetErrorPopUp}
        />
      )}

      {displayPasswordResetSuccessfullPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Félicitations !</div>
            <div id="pop-up-text-container">
              Votre mot de passe a bien été réinitialisé. Vous pouvez vous
              reconnecter.
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayPasswordResetSuccessfullPopUp(false);
                  navigate("/login");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Se connecter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResetPasswordForm;
