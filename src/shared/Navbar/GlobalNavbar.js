import React, { useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom, userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import { signOut } from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";
import { IoMdLogOut } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import PopUpInfo from "../PopUps/PopUpInfo";
import { RiAccountPinCircleLine } from "react-icons/ri";

const GlobalNavbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const navigate = useNavigate();

  const [displayLogoutSuccessfullPopUp, setDisplayLogoutSuccessfullPopUp] =
    useState(false);

  const [displayLogoutErrorPopUp, setDisplayLogoutErrorPopUp] = useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = useState(null);

  const [userData, setUserData] = useAtom(userDataAtom);

  return (
    <>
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

          {isUserConnected ? (
            <>
              <div
                onClick={() =>
                  signOut(
                    setDisplayLogoutSuccessfullPopUp,
                    setLogoutErrorMessage,
                    setDisplayLogoutErrorPopUp,
                    setIsUserConnected,
                    setUserData,
                    navigate
                  )
                }
                className="navbar-menu-container"
              >
                {/* <IoMdLogOut className="icon-logout-button-container" /> */}
                Déconnexion
              </div>

              <div
                className="navbar-menu-container"
                onClick={() => navigate("/dashboard")}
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

      {displayLogoutSuccessfullPopUp && (
        <PopUpInfo
          popUpTitle="Déconnexion effectuée."
          popUpText={"Vous êtes maintenant déconnecté."}
          setDisplayPopUp={setDisplayLogoutSuccessfullPopUp}
        />
      )}

      {displayLogoutErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de la déconnexion."
          popUpText={logoutErrorMessage}
          setDisplayPopUp={setDisplayLogoutErrorPopUp}
        />
      )}
    </>
  );
};

export default GlobalNavbar;
