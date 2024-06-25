import React from "react";
import logo from "../../images/logo_seul.png";

const Navbar = () => {
  return (
    <nav>
      <div id="navbar">
        <div id="connexion-container">SIGNUP/IN</div>
        <div id="logo-container">
          <img src={logo} alt="logo du site" id="navbar-logo"></img>
        </div>
        <div id="contact-container">CONTACT</div>
      </div>
    </nav>
  );
};

export default Navbar;
