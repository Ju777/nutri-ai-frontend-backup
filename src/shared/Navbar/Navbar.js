import React, { useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import { signOut } from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";
import PopUps from "../PopUps/PopUps";
import { IoMdLogOut } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";

const Navbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const navigate = useNavigate();

  const [displayLogoutSuccessfullPopUp, setDisplayLogoutSuccessfullPopUp] =
    useState(false);

  const [displayLogoutErrorPopUp, setDisplayLogoutErrorPopUp] = useState(false);
  const [logoutErrorMessage, setLogoutErrorMessage] = useState(null);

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

          <div id="connexion-container">
            {isUserConnected ? (
              <button
                onClick={() =>
                  signOut(
                    setDisplayLogoutSuccessfullPopUp,
                    setLogoutErrorMessage,
                    setDisplayLogoutErrorPopUp,
                    setIsUserConnected,
                    navigate
                  )
                }
              >
                <IoMdLogOut className="icon-logout-button-container" />
              </button>
            ) : (
              <>
                <span onClick={() => navigate("/sign-up")} className="cursor-pointer">Inscription</span>
                <span onClick={() => navigate("/login")} className="cursor-pointer"> Connexion</span>
              </>
            )}
          </div>

          <MdOutlineMail className="icon-contact-button-container" />
        </div>
      </nav>

      {displaySignUpForm && (
        <SignUpForm setDisplaySignUpForm={setDisplaySignUpForm} />
      )}

      {displayLogoutSuccessfullPopUp && (
        <PopUps
          popUpTitle="Déconnexion effectuée."
          popUpText={"Vous êtes maintenant déconnecté."}
          setDisplayPopUp={setDisplayLogoutSuccessfullPopUp}
        />
      )}

      {displayLogoutErrorPopUp && (
        <PopUps
          popUpTitle="Erreur lors de la déconnexion."
          popUpText={logoutErrorMessage}
          setDisplayPopUp={setDisplayLogoutErrorPopUp}
        />
      )}
    </>
  );
};

export default Navbar;
