import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { isSessionActive } from "../../utils/functions/functionsForSessionManagement";
import { useAtomValue } from "jotai";
import { isUserConnectedAtom } from "../../atoms/SessionAtom";

const NeedAuthentication = () => {
  const navigate = useNavigate();
  const isUserConnected = useAtomValue(isUserConnectedAtom)
  return (
    <>
      {isUserConnected ? (
        <Outlet />
      ) : (
        <>
          <div id="pop-up-modal-container">
            <div id="pop-up-container">
              <div id="pop-up-title-container">Accès non autorisé</div>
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
        </>
      )}
    </>
  );
};

export default NeedAuthentication;
