import React, { useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom, userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import { signOut } from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";
import PopUpInfo from "../PopUps/PopUpInfo";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import ModalLoader from "../Loader/ModalLoader";
import { isSessionActive } from "../../utils/functions/functionsForSessionManagement";

const GlobalNavbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const navigate = useNavigate();

  // const [displayLogoutSuccessfullPopUp, setDisplayLogoutSuccessfullPopUp] =
  //   useState(false);

  const [displayLogoutErrorPopUp, setDisplayLogoutErrorPopUp] = useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = useState(null);

  const [userData, setUserData] = useAtom(userDataAtom);

  const [displaySignOutConfirmationPopUp, setDisplaySignOutConfirmationPopUp] =
    useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);

  const handleSignOut = () => {
    setDisplaySignOutConfirmationPopUp(false);
    setDisplayLoader(true);
    signOut(
      // setDisplayLogoutSuccessfullPopUp,
      setLogoutErrorMessage,
      setDisplayLogoutErrorPopUp,
      setIsUserConnected,
      setUserData,
      setDisplayLoader,
      navigate
    );
  };

  return (
    <>
      {displayLoader && <ModalLoader />}

      <nav>
        <div id="navbar">
          <div id="logo-container">
            <img
              src={logo}
              alt="logo du site"
              id="navbar-logo"
              onClick={() => navigate("/")}
            ></img>
          </div>

          <div>
            <p onClick={() => isSessionActive(setIsUserConnected)}>Status</p>
          </div>

          <div
            onClick={() => navigate("/tests")}
            className="navbar-menu-container"
          >
            Tests
          </div>

          {isUserConnected ? (
            <>
              <div
                onClick={() => setDisplaySignOutConfirmationPopUp(true)}
                className="navbar-menu-container"
              >
                Déconnexion
              </div>

              <div
                className="navbar-menu-container"
                onClick={() => navigate("/user-details")}
              >
                {userData && userData.email}
              </div>
            </>
          ) : (
            <>
              <div
                onClick={() => navigate("/sign-up")}
                className="navbar-menu-container"
              >
                Inscription
              </div>
              <div
                onClick={() => navigate("/login")}
                className="navbar-menu-container"
              >
                {" "}
                Connexion
              </div>
            </>
          )}

          {userData && userData.role === "admin" && (
            <>
              <div
                onClick={() => navigate("/management-team")}
                className="navbar-menu-container"
              >
                {" "}
                Admin
              </div>

              <div
                onClick={() => navigate("/payment")}
                className="navbar-menu-container"
              >
                {" "}
                Paiement
              </div>
            </>
          )}

          <div
            onClick={() => navigate("/contact")}
            className="navbar-menu-container"
          >
            {/* <MdOutlineMail className="icon-contact-button-container" /> */}
            Contact
          </div>
        </div>
      </nav>

      {displaySignUpForm && (
        <SignUpForm setDisplaySignUpForm={setDisplaySignUpForm} />
      )}
      {/* 
      {displayLogoutSuccessfullPopUp && (
        <PopUpInfo
          popUpTitle="Déconnexion effectuée."
          popUpText={"Vous êtes maintenant déconnecté."}
          setDisplayPopUp={setDisplayLogoutSuccessfullPopUp}
        />
      )} */}

      {displayLogoutErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de la déconnexion."
          popUpText={logoutErrorMessage}
          setDisplayPopUp={setDisplayLogoutErrorPopUp}
        />
      )}

      {displaySignOutConfirmationPopUp && (
        <>
          <div id="pop-up-modal-container">
            <div id="pop-up-container">
              <div id="pop-up-title-container">Vous allez être déconnecté</div>
              <div id="pop-up-text-container">Poursuivre ?</div>

              <div
                onClick={() => {
                  handleSignOut();
                }}
              >
                <IoIosCheckmarkCircle className="icon-ok-button-container" />
              </div>
              <div onClick={() => setDisplaySignOutConfirmationPopUp(false)}>
                <IoIosCloseCircle className="icon-close-button-container" />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default GlobalNavbar;
