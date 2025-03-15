import React, { useEffect, useState } from "react";
import { signIn } from "../../utils/functions/functionsForSessionManagement";
import { useAtom } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../utils/functions/functionsForFormsInputsManagement";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";

const SignInForm = () => {
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);

  const [signInErrorMessage, setSignInErrorMessage] = useState("");
  const [displaySignInErrorPopUp, setDisplaySignInErrorPopUp] = useState(false);

  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const navigate = useNavigate();

  const [displayLoader, setDisplayLoader] = useState(false);

  useEffect(() => {
    isUserConnected
      ? navigate("/user-dashboard")
      : setCaptcha(generateCaptcha());
  }, [isUserConnected, navigate]);

  const handleSignIn = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const password = cleanInput(e.target.password.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    setDisplayLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
    }

    isCaptchaValid(captchaFromInput, captcha) &&
      signIn(
        email,
        password,
        setIsUserConnected,
        setSignInErrorMessage,
        setDisplaySignInErrorPopUp,
        setDisplayLoader,
        navigate
      );
  };

  return (
    <>
      {(displayLoader || isUserConnected) && <ModalLoader />}

      <div className="form-container">
        <form onSubmit={handleSignIn}>
          <div className="title-container">
            <h1>CONNEXION</h1>
          </div>
          <div>
            <div>
              <label htmlFor="email">email</label>
            </div>
            <div>
              <input
                id="email"
                type="email"
                name="email"
                className="text-input"
                required
              />
            </div>
          </div>
          <div>
            <div>
              <label htmlFor="password">mot de passe</label>
            </div>
            <div>
              <input
                id="password"
                type="password"
                name="password"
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

          <div>
            <button type="submit">
              <IoIosCheckmarkCircle className="icon-ok-button-container" />
            </button>
          </div>
        </form>
        <div>
          <button onClick={() => navigate("/reset-user-password")}>
            Réinitialiser le mot de passe ?
          </button>
        </div>
        <div>
          <button onClick={() => navigate("/sign-up")}>
            Créer un compte ?
          </button>
        </div>
      </div>

      {displaySignInErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur à la connexion."
          popUpText={signInErrorMessage}
          setDisplayPopUp={setDisplaySignInErrorPopUp}
        />
      )}

      {displayCaptchaErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}
    </>
  );
};

export default SignInForm;
