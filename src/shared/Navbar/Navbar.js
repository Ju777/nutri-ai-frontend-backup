import React, { useState } from "react";
import logo from "../../images/logo_seul.png";
import SignUpForm from "../../pages/SignUp/SignUpForm";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import { signOut } from "../../utils/functions/functionsForSessionManagement";

const Navbar = () => {
  const [displaySignUpForm, setDisplaySignUpForm] = useState(false);
  const [isUserConnected, setIsUserConnected] = useAtom(isUserConnectedAtom);

  return (
    <>
      <nav>
        <div id="navbar">
          <div id="connexion-container">
            {isUserConnected ? (
              <span onClick={() => signOut(setIsUserConnected)}>LOGOUT</span>
            ) : (
              <>
                <span onClick={() => setDisplaySignUpForm(true)}>SIGN-UP</span>{" "}
                /<span>SIGN-IN</span>
              </>
            )}
          </div>
          <div id="logo-container">
            <img src={logo} alt="logo du site" id="navbar-logo"></img>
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
