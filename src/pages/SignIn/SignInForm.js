import React, { useEffect, useState } from "react";
import { signIn } from "../../utils/functions/functionsForSessionManagement";
import { useSetAtom } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import {
  cleanInput,
  generateCaptcha,
  isCaptchaValid,
} from "../../utils/functions/functionsForFormsInputsManagement";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";
// import Loader from "../../shared/Loader/Loader";
import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";

const SignInForm = () => {
  const setIsUserConnected = useSetAtom(isUserConnectedAtom);

  const [signInErrorMessage, setSignInErrorMessage] = useState("");
  const [displaySignInErrorPopUp, setDisplaySignInErrorPopUp] = useState(false);

  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  // const [showLoader, setShowLoader] = useState(false);

  const navigate = useNavigate();

  const [displayLoader, setDisplayLoader] = useState(false);

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSignIn = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const password = cleanInput(e.target.password.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    // setShowLoader(true);
    setDisplayLoader(true);

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      // setShowLoader(false);
    }

    isCaptchaValid(captchaFromInput, captcha) &&
      signIn(
        email,
        password,
        setIsUserConnected,
        // setDisplaySignUpForm,
        setSignInErrorMessage,
        setDisplaySignInErrorPopUp,
        setDisplayLoader,
        navigate
      );
  };

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <>
          {" "}
          <div className="form-container">
            <form onSubmit={handleSignIn}>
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

            <div onClick={() => navigate("/reset-user-password")}>
              Mot de passe perdu ?
            </div>
            <div onClick={() => navigate("/sign-up")}>Créer un compte ?</div>
          </div>
        </>
      )}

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
