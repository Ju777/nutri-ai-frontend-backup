import React from "react";
import { Outlet } from "react-router-dom";
import PopUps from "../PopUps/PopUps";
import { isUserConnected } from "../../utils/functions/functionsForSessionManagement";

const ProtectedRoutes = () => {
  return (
    <>
      {isUserConnected() ? (
        <Outlet />
      ) : (
        <>
          <PopUps
            popUpTitle="Accès non autorisé"
            popUpText="Vous devez vous connecter pour poursuivre"
          />
        </>
      )}
    </>
  );
};

export default ProtectedRoutes;
