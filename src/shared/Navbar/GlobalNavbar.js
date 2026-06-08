import React, { useEffect } from "react";
import logo from "../../images/logo.png";
import { useAtom } from "jotai";
import { isUserConnectedAtom, userDataAtom } from "../../atoms/SessionAtom";
import {
  isSessionActive,
  checkSessionCookiePresence,
  signOut,
} from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import Button from "../../shared/UI/Button/Button";
import Modal from "../UI/Modal/Modal";
import PopUpInfo from "../PopUps/PopUpInfo";
import ModalLoader from "../Loader/ModalLoader";

const GlobalNavbar = () => {
  const navigate = useNavigate();

  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const [userData, setUserData] = useAtom(userDataAtom);

  const [displaySignOutConfirmationPopUp, setDisplaySignOutConfirmationPopUp] =
    React.useState(false);

  const [displayLogoutErrorPopUp, setDisplayLogoutErrorPopUp] =
    React.useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = React.useState(null);

  const [displayLoader, setDisplayLoader] = React.useState(false);
  const [displaySessionExpiredPopUp, setDisplaySessionExpiredPopUp] =
    React.useState(false);

  const handleSignOut = () => {
    setDisplaySignOutConfirmationPopUp(false);
    setDisplayLoader(true);

    signOut(
      setLogoutErrorMessage,
      setDisplayLogoutErrorPopUp,
      setIsUserConnected,
      setUserData,
      setDisplayLoader,
      navigate,
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!isUserConnected) return;

      if (checkSessionCookiePresence()) {
        setDisplaySessionExpiredPopUp(false);
      } else {
        Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
        setIsUserConnected(false);
        setUserData(null);
        setDisplaySessionExpiredPopUp(true);
      }
    }, 300000);

    return () => clearInterval(intervalId);
  }, [isUserConnected, setIsUserConnected, setUserData]);

  return (
    <>
      {displayLoader && <ModalLoader />}

      <nav className="sticky top-0 z-50 bg-background border-b border-green-900/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center">
            <button onClick={() => navigate("/")}>
              <img
                src={logo}
                alt="logo"
                className="h-10 w-auto object-contain"
              />
            </button>
          </div>

          {/* CENTER */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/contact")}>
              Contact
            </Button>

            {isUserConnected && (
              <Button
                variant="primary"
                onClick={() => navigate("/user-recipes-list")}
              >
                Mes recettes
              </Button>
            )}

            {isUserConnected && userData?.role === "admin" && (
              <Button
                variant="secondary"
                onClick={() => navigate("/management-team")}
              >
                Admin
              </Button>
            )}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => isSessionActive(setIsUserConnected)}
            >
              {isUserConnected ? "connecté" : "non connecté"}
            </Button>

            {isUserConnected ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => navigate("/user-dashboard")}
                >
                  {userData?.email}
                </Button>

                <Button
                  variant="danger"
                  onClick={() => setDisplaySignOutConfirmationPopUp(true)}
                >
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Button variant="primary" onClick={() => navigate("/sign-up")}>
                  Inscription
                </Button>

                <Button variant="secondary" onClick={() => navigate("/login")}>
                  Connexion
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {displaySignOutConfirmationPopUp && (
        <Modal
          title="Déconnexion"
          onClose={() => setDisplaySignOutConfirmationPopUp(false)}
          actions={
            <>
              <Button variant="danger" onClick={handleSignOut}>
                Confirmer
              </Button>
              <Button
                variant="ghost"
                onClick={() => setDisplaySignOutConfirmationPopUp(false)}
              >
                Annuler
              </Button>
            </>
          }
        >
          Confirmer la déconnexion ?
        </Modal>
      )}

      {displayLogoutErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de la déconnexion"
          popUpText={logoutErrorMessage}
          setDisplayPopUp={setDisplayLogoutErrorPopUp}
        />
      )}

      {displaySessionExpiredPopUp && (
        <Modal
          title="Session expirée"
          onClose={() => setDisplaySessionExpiredPopUp(false)}
          actions={
            <Button
              variant="danger"
              onClick={() => {
                setDisplaySessionExpiredPopUp(false);
                navigate("/login");
              }}
            >
              Se reconnecter
            </Button>
          }
        >
          Veuillez vous reconnecter.
        </Modal>
      )}
    </>
  );
};

export default GlobalNavbar;
