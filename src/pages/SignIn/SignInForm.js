import React, { useEffect, useState } from "react";
import { signIn } from "../../utils/functions/functionsForSessionManagement";
import { useSetAtom } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../utils/functions/functionsForFormsInputsManagement";
import PopUps from "../../shared/PopUps/PopUps";
import { IoIosCheckmarkCircle } from "react-icons/io";
import ClipLoader from "react-spinners/ClipLoader";
import { useNavigate } from "react-router-dom";

const SignInForm = () => {
  const setIsUserConnected = useSetAtom(isUserConnectedAtom);

  const [signInErrorMessage, setSignInErrorMessage] = useState("");
  const [displaySignInErrorPopUp, setDisplaySignInErrorPopUp] = useState(false);

  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [showLoader, setShowLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSignIn = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const password = cleanInput(e.target.password.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    setShowLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      setShowLoader(false);
    }

    isCaptchaValid(captchaFromInput, captcha) &&
      signIn(
        email,
        password,
        setIsUserConnected,
        // setDisplaySignUpForm,
        setSignInErrorMessage,
        setDisplaySignInErrorPopUp,
        setShowLoader,
        navigate
      );
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={(e) => handleSignIn(e)}>
          <div className="title-container">
            <h1>CONNEXION</h1>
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
              <label>mot de passe</label>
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

        <div onClick={() => navigate("/reset-user-password")}>
          Mot de passe perdu ?
        </div>
        <div onClick={() => navigate("/sign-up")}>Créer un compte ?</div>
      </div>

      {displaySignInErrorPopUp && (
        <PopUps
          popUpTitle="Erreur à l'inscription."
          popUpText={
            signInErrorMessage +
            " - Contactez l'assistance si le problème persiste."
          }
          setDisplayPopUp={setDisplaySignInErrorPopUp}
        />
      )}

      {displayCaptchaErrorPopUp && (
        <PopUps
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}
    </>
  );
};

export default SignInForm;
