import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneVolume } from "react-icons/fa";

const FooterContact = () => {
  return (
    <div id="footer-contact">
      <p className="contact-item">
        <FaEnvelope color="#99CC68" />{" "}
        <a href="mailto:contact@entreprise.com">contact@entreprise.com</a>
      </p>
      <p className="contact-item">
        <FaPhoneVolume color="#99CC68" />{" "}
        <a href="tel:+33123456789">+33 1 23 45 67 89</a>
      </p>
      <p className="contact-item">
        <FaMapMarkerAlt color="#99CC68" />{" "}
        <a href="https://goo.gl/maps/exemple" target="_blank" rel="noreferrer">
          123 Rue Exemple, 75000 Paris, France{" "}
        </a>
      </p>
    </div>
  );
};

export default FooterContact;
