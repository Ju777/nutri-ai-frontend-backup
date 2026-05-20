// import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAtomValue } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";
import ModalLoader from "../Loader/ModalLoader";

const NeedAuthentication = () => {
  const navigate = useNavigate();
  const isUserConnected = useAtomValue(isUserConnectedAtom);
  // const [authLoaded, setAuthLoaded] = useState(false);

  // useEffect(() => {
  //   // On simule un délai de chargement de 500 ms pour laisser le temps de déterminer si l'utilisateur est connecté
  //   const timer = setTimeout(() => {
  //     setAuthLoaded(true);
  //   }, 1000); // Tu peux ajuster cette valeur selon tes besoins

  //   return () => clearTimeout(timer);
  // }, []);

  // // Pendant le chargement, on peut afficher rien ou un indicateur de chargement (spinner)
  // if (!authLoaded) {
  //   return <ModalLoader />; // ou <Spinner /> si tu préfères afficher un indicateur de chargement
  // }

  return (
    <>
      {isUserConnected === null && <ModalLoader />}
      
      {isUserConnected ? (
        <Outlet />
      ) : (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Connexion requise</div>
            <div id="pop-up-text-container">
              Vous devez être connecté pour poursuivre.
            </div>
            <div>
              <button
                onClick={() => {
                  navigate("/login");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Se connecter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NeedAuthentication;
