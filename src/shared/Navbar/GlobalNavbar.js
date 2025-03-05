import React, { useEffect, useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom, userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import {
  signOut,
  isSessionActive,
  checkSessionCookiePresence,
} from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";
import PopUpInfo from "../PopUps/PopUpInfo";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import ModalLoader from "../Loader/ModalLoader";
import Cookies from "js-cookie";

const GlobalNavbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const navigate = useNavigate();
  const [displayLogoutErrorPopUp, setDisplayLogoutErrorPopUp] = useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = useState(null);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [displaySignOutConfirmationPopUp, setDisplaySignOutConfirmationPopUp] =
    useState(false);
  const [displayLoader, setDisplayLoader] = useState(false);

  const [displaySessionExpiredPopUp, setDisplaySessionExpiredPopUp] =
    useState(false);

  const handleSignOut = () => {
    setDisplaySignOutConfirmationPopUp(false);
    setDisplayLoader(true);
    signOut(
      setLogoutErrorMessage,
      setDisplayLogoutErrorPopUp,
      setIsUserConnected,
      setUserData,
      setDisplayLoader,
      navigate
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (isUserConnected) {
        if (checkSessionCookiePresence()) {
          setDisplaySessionExpiredPopUp(false);
        } else {
          Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
          setIsUserConnected(false);
          setUserData(null);
          setDisplaySessionExpiredPopUp(true);
        }
      }
    }, 300000); // Check is made every 5 minutes

    return () => clearInterval(intervalId);
  }, [isUserConnected, setIsUserConnected, setUserData]);

  return (
    <>
      {displayLoader && <ModalLoader />}

      <nav>
        <div id="navbar">
          <div id="logo-container">
            <button id="navbar-logo-button" onClick={() => navigate("/")}>
              <img src={logo} alt="logo du site" id="navbar-logo" />
            </button>
          </div>

          <button
            className="navbar-menu-button"
            onClick={() => isSessionActive(setIsUserConnected)}
          >
            Status : {displaySessionExpiredPopUp.toString()}
          </button>
          <button
            className="navbar-menu-button"
            onClick={() => navigate("/tests")}
          >
            Tests
          </button>

          {isUserConnected ? (
            <>
              <button
                className="navbar-menu-button"
                onClick={() => setDisplaySignOutConfirmationPopUp(true)}
              >
                Déconnexion
              </button>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/user-dashboard")}
              >
                {userData?.user?.email}
              </button>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/user-recipes-list")}
              >
                Mes recettes
              </button>
            </>
          ) : (
            <>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/sign-up")}
              >
                Inscription
              </button>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/login")}
              >
                Connexion
              </button>
            </>
          )}

          {userData?.user?.role === "admin" && (
            <>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/management-team")}
              >
                Admin
              </button>
              <button
                className="navbar-menu-button"
                onClick={() => navigate("/payment")}
              >
                Paiement
              </button>
            </>
          )}

          <button
            className="navbar-menu-button"
            onClick={() => navigate("/contact")}
          >
            Contact
          </button>
        </div>
      </nav>

      {displaySignUpForm && (
        <SignUpForm setDisplaySignUpForm={setDisplaySignUpForm} />
      )}

      {displayLogoutErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de la déconnexion."
          popUpText={logoutErrorMessage}
          setDisplayPopUp={setDisplayLogoutErrorPopUp}
        />
      )}

      {displaySignOutConfirmationPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Vous allez être déconnecté</div>
            <div id="pop-up-text-container">Poursuivre ?</div>

            <button
              onClick={handleSignOut}
              className="icon-button"
              aria-label="Confirmer la déconnexion"
            >
              <IoIosCheckmarkCircle className="icon-ok-button-container" />
            </button>

            <button
              onClick={() => setDisplaySignOutConfirmationPopUp(false)}
              className="icon-button"
              aria-label="Annuler la déconnexion"
            >
              <IoIosCloseCircle className="icon-close-button-container" />
            </button>
          </div>
        </div>
      )}

      {displaySessionExpiredPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Session expirée</div>
            <div id="pop-up-text-container">Veuillez vous reconnecter.</div>

            <div>
              <button
                onClick={() => {
                  setDisplaySessionExpiredPopUp(false);
                  navigate("/login");
                }}
                className="font-dark-blue1 background-color-red"
              >
                SE CONNECTER
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GlobalNavbar;
