import React, { useEffect, useState } from "react";
import { signUp } from "../../utils/functions/functionsForSessionManagement";
import { useSetAtom } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import {
  cleanInput,
  doPasswordsMatch,
  generateCaptcha,
  isCaptchaValid,
  isPasswordSecure,
} from "../../utils/functions/functionsForFormsInputsManagement";
import PopUps from "../../shared/PopUps/PopUps";
import { IoIosCheckmarkCircle } from "react-icons/io";
import ClipLoader from "react-spinners/ClipLoader";
import { useNavigate } from "react-router-dom";

const SignUpForm = () => {
  const setIsUserConnected = useSetAtom(isUserConnectedAtom);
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

  const [showLoader, setShowLoader] = useState(false);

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

    setShowLoader(true);

    if (!doPasswordsMatch(password, confirmedPassword)) {
      setDisplayPasswordsAreDifferentPopUp(true);
      setShowLoader(false);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      !isPasswordSecure(password)
    ) {
      setDisplayIsPasswordSecurePopUp(true);
      setShowLoader(false);
    }

    if (!isCaptchaValid(captchaFromInput, captcha)) {
      setDisplayCaptchaErrorPopUp(true);
      setShowLoader(false);
    }

    if (
      doPasswordsMatch(password, confirmedPassword) &&
      isPasswordSecure(password) &&
      isCaptchaValid(captchaFromInput, captcha)
    ) {
      signUp(
        email,
        password,
        setIsUserConnected,
        setSignUpErrorMessage,
        setDisplaySignUpErrorPopUp,
        setShowLoader,
        setDisplayValidateYourRegistrationPopUp,
        navigate,
      );
    }
  };

  return (
    <>
      <div className="form-container">
        <form onSubmit={(e) => handleSignUp(e)}>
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
                minuscules, des chiffres et des caractères spéciaux !@#$%^&* .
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

        <div onClick={() => navigate("/login")}>Déjà inscrit ?</div>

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

      {displayPasswordsAreDifferentPopUp && (
        <PopUps
          popUpTitle="Erreur sur les mots de passe"
          popUpText="Les mots de passe saisis ne correspondent pas."
          setDisplayPopUp={setDisplayPasswordsAreDifferentPopUp}
        />
      )}

      {displayIsPasswordSecurePopUp && (
        <PopUps
          popUpTitle="Erreur sur le mot de passe"
          popUpText="La sécurité de votre mot de passe est insuffisante. Il doit contenir au minimum 12 signes mélangeant des majuscules, des minuscules, des chiffres et des caractères spéciaux parmi ! @ # $ % ^ & * ."
          setDisplayPopUp={setDisplayIsPasswordSecurePopUp}
        />
      )}

      {displaySignUpErrorPopUp && (
        <PopUps
          popUpTitle="Erreur à l'inscription."
          popUpText={
            signUpErrorMessage +
            " - Contactez l'assistance si le problème persiste."
          }
          setDisplayPopUp={setDisplaySignUpErrorPopUp}
        />
      )}

      {displayCaptchaErrorPopUp && (
        <PopUps
          popUpTitle="Erreur de CAPTCHA."
          popUpText={`Vous devez saisir : ${captcha}`}
          setDisplayPopUp={setDisplayCaptchaErrorPopUp}
        />
      )}

      {displayValidateYourRegistrationPopUp && (
        <PopUps
          popUpTitle="Vérifier vos emails"
          popUpText={
            "Veuillez valider votre inscription depuis le lien envoyé sur votre email."
          }
          setDisplayPopUp={setDisplayValidateYourRegistrationPopUp}
        />
      )}

      {displayCGUPopUp && (
        <PopUps
          popUpTitle="Conditions générales"
          popUpText=""
          setDisplayPopUp={setDisplayCGUPopUP}
        />
      )}

      {displayPrivacyPolicyPopUp && (
        <PopUps
          popUpTitle="Politique de confidentialité"
          popUpText=""
          setDisplayPopUp={setDisplayPrivacyPolicyPopUp}
        />
      )}

      {displayCookiesPolicyPopUp && (
        <PopUps
          popUpTitle="Politique d’utilisation des cookies"
          popUpText=""
          setDisplayPopUp={setDisplayCookiesPolicyPopUp}
        />
      )}
    </>
  );
};

export default SignUpForm;
