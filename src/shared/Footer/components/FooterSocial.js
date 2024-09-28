import React from "react";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";

const FooterSocial = () => {
  return (
    <div id="footer-social">
      <p>Nos réseaux</p>
      <p>
        <a
          href="https://facebook.com/entreprise"
          target="_blank"
          rel="noreferrer"
        >
          <FaFacebook />
        </a>
        <a
          href="https://twitter.com/entreprise"
          target="_blank"
          rel="noreferrer"
        >
          <FaXTwitter />
        </a>
        <a
          href="https://linkedin.com/company/entreprise"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://instagram.com/entreprise"
          target="_blank"
          rel="noreferrer"
        >
          <AiFillInstagram />
        </a>
        <a
          href="https://youtube.com/c/entreprise"
          target="_blank"
          rel="noreferrer"
        >
          <FaYoutube />
        </a>
      </p>
    </div>
  );
};

export default FooterSocial;
