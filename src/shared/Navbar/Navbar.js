import React, { useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import { signOut } from "../../utils/functions/functionsForSessionManagement";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);
  const navigate = useNavigate();

  return (
    <>
      <nav>
        <div id="navbar">
          <div id="connexion-container">
            {isUserConnected ? (
              <span onClick={() => signOut(setIsUserConnected, navigate)}>
                LOGOUT
              </span>
            ) : (
              <>
                <span onClick={() => navigate("/sign-up")}>SIGN UP </span>/ 
                <span onClick={() => navigate("/login")}> LOGIN</span>
              </>
            )}
          </div>
          <div id="logo-container">
            <img
              src={logo}
              alt="logo du site"
              id="navbar-logo"
              onClick={() => navigate("/")}
            ></img>
          </div>
          <div id="contact-container">CONTACT</div>
        </div>
      </nav>

      {displaySignUpForm && (
        <SignUpForm setDisplaySignUpForm={setDisplaySignUpForm} />
      )}
    </>
  );
};

export default Navbar;
