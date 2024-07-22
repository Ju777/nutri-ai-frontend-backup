import React, { useEffect, useState } from "react";
import { signUp } from "../../utils/functions/functionsForSessionManagement";
import {
  cleanInput,
  doPasswordsMatch,
  generateCaptcha,
  isCaptchaValid,
  isPasswordSecure,
} from "../../utils/functions/functionsForFormsInputsManagement";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useNavigate } from "react-router-dom";
// import Loader from "../../shared/Loader/Loader";
import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";

const SignUpForm = () => {
  const [
    displayPasswordsAreDifferentPopUp,
    setDisplayPasswordsAreDifferentPopUp,
  ] = useState(false);

  const [displayIsPasswordSecurePopUp, setDisplayIsPasswordSecurePopUp] =
    useState(false);

  const [signUpErrorMessage, setSignUpErrorMessage] = useState("");
  const [displaySignUpErrorPopUp, setDisplaySignUpErrorPopUp] = useState(false);

  const [displayCGUPopUp, setDisplayCGUPopUP] = useState(false);
  const [displayPrivacyPolicyPopUp, setDisplayPrivacyPolicyPopUp] =
    useState(false);
  const [displayCookiesPolicyPopUp, setDisplayCookiesPolicyPopUp] =
    useState(false);

  const [captcha, setCaptcha] = useState(null);
  const [displayCaptchaErrorPopUp, setDisplayCaptchaErrorPopUp] =
    useState(false);

  const [
    displayValidateYourRegistrationPopUp,
    setDisplayValidateYourRegistrationPopUp,
  ] = useState(false);

  // const [showLoader, setShowLoader] = useState(false);
  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleSignUp = (e) => {
    e.preventDefault();

    const email = cleanInput(e.target.email.value);
    const password = cleanInput(e.target.password.value);
    const confirmedPassword = cleanInput(e.target.confirmed.value);
    const captchaFromInput = cleanInput(e.target.captcha.value);

    if (!doPasswordsMatch(password, confirmedPassword)) {
      setDisplayPasswordsAreDifferentPopUp(true);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      !isPasswordSecure(password)
    ) {
      setDisplayIsPasswordSecurePopUp(true);
    }

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      isPasswordSecure(password) &&
      isCaptchaValid(captchaFromInput, captcha)
    ) {
      setDisplayLoader(true);
      signUp(
        email,
        password,
        setSignUpErrorMessage,
        setDisplaySignUpErrorPopUp,
        setDisplayLoader,
        setDisplayValidateYourRegistrationPopUp
      );
    }
  };

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <>
          <div className="form-container">
            <form onSubmit={handleSignUp}>
              <div className="form-title-container">
                <h1>INSCRIPTION</h1>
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
                  <label>
                    mot de passe
                    <br /> au minimum 12 signes mélangeant des majuscules, des
                    minuscules, des chiffres et des caractères spéciaux !@#$%^&*
                    .
                  </label>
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

            <div onClick={() => navigate("/login")}>Déjà inscrit ?</div>
            <div onClick={() => navigate("/resend-confirmation-email")}>
              Renvoyer l'email d'activation ?
            </div>

            <div id="policies-disclaimer-container">
              En vous inscrivant, vous acceptez nos{" "}
              <span
                onClick={() => setDisplayCGUPopUP(true)}
                className="cursor-pointer font-family-designosaur"
              >
                Conditions générales
              </span>
              . Découvrez comment nous recueillons, utilisons et partageons vos
              données en lisant notre{" "}
              <span
                onClick={() => setDisplayPrivacyPolicyPopUp(true)}
                className="cursor-pointer font-family-designosaur"
              >
                Politique de confidentialité
              </span>{" "}
              et comment nous utilisons les cookies et autres technologies
              similaires en consultant notre{" "}
              <span
                onClick={() => setDisplayCookiesPolicyPopUp(true)}
                className="cursor-pointer font-family-designosaur"
              >
                Politique d’utilisation des cookies
              </span>
              .
            </div>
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

      {displaySignUpErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur à l'inscription."
          popUpText={signUpErrorMessage}
          setDisplayPopUp={setDisplaySignUpErrorPopUp}
        />
      )}

      {displayCaptchaErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayCGUPopUp && (
        <PopUpInfo
          popUpTitle="Conditions générales"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayCGUPopUP}
        />
      )}

      {displayPrivacyPolicyPopUp && (
        <PopUpInfo
          popUpTitle="Politique de confidentialité"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayPrivacyPolicyPopUp}
        />
      )}

      {displayCookiesPolicyPopUp && (
        <PopUpInfo
          popUpTitle="Politique d’utilisation des cookies"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayCookiesPolicyPopUp}
        />
      )}

      {displayValidateYourRegistrationPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Confirmation d'inscription</div>
            <div id="pop-up-text-container">
              Veuillez valider votre inscription depuis le lien envoyé sur votre
              email (vérifiez les messages indésirables). Si vous ne recevez pas
              cette email, merci de prendre contact avec notre assistance via la
              page Contact.
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayValidateYourRegistrationPopUp(false);
                  navigate("/resend-confirmation-email");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Je n'ai pas reçu l'email
              </button>
            </div>

            <div>
              <button
                onClick={() => {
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

export default SignUpForm;
