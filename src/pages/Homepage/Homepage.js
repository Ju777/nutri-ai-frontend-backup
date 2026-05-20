import React, { useEffect } from "react";

const Homepage = () => {
  useEffect(() => {
    // Test de la Content Security Policy (CSP) : injection de script
    // const script = document.createElement("script");
    // script.innerHTML = 'alert("Test d\'injection de script !");'; // Script malveillant corrigé
    // document.body.appendChild(script); // Ajout du script à la page

    // return () => {
    //   document.body.removeChild(script); // Nettoyage après le test
    // };
  }, []);

  return (
    <>
      <div>
        <h1 className="text-center">mIAm</h1>
        <h2 className="text-center">L'IA qui crée des recettes alternatives saines et gourmandes !</h2>
      </div>

      {/* <div>
        <h2>Test de la Content Security Policy (CSP)</h2>
        <img
          src="https://www.iana.org/_img/2025.01/iana-logo-header.svg"
          alt="Test de CSP"
          style={{ width: "100%", height: "auto" }}
        />
      </div> */}
    </>
  );
};

export default Homepage;
