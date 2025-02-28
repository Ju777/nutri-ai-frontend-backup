import React, { useState } from "react";
import PopUpInfo from "../../PopUps/PopUpInfo";

const FooterLegals = () => {
  const [displayLegalMentionsPopUp, setDisplayLegalMentionsPopUp] =
    useState(false);
  const [displayPrivacyPolicyPopUp, setDisplayPrivacyPolicyPopUp] =
    useState(false);

  return (
    <>
      <div id="footer-legals">
        <p>&copy; 2024 Nom de l'Entreprise. Tous droits réservés.</p>
        <p>
          <button
            onClick={() => setDisplayLegalMentionsPopUp(true)}
            className="cursor-pointer font-family-designosaur"
          >
            Mentions légales
          </button>{" "}
          |{" "}
          <button
            onClick={() => setDisplayPrivacyPolicyPopUp(true)}
            className="cursor-pointer font-family-designosaur"
          >
            Politique de confidentialité
          </button>{" "}
        </p>
      </div>

      {displayLegalMentionsPopUp && (
        <PopUpInfo
          popUpTitle="Mentions légales"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayLegalMentionsPopUp}
        />
      )}

      {displayPrivacyPolicyPopUp && (
        <PopUpInfo
          popUpTitle="Politique de confidentialité"
          popUpText="Dernière mise à jour le 01/01/2024"
          setDisplayPopUp={setDisplayPrivacyPolicyPopUp}
        />
      )}
    </>
  );
};

export default FooterLegals;
