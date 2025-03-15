import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../atoms/SessionAtom";
import { isUserAdmin } from "../../utils/functions/functionsForSessionManagement";
import ModalLoader from "../Loader/ModalLoader";

const NeedAnAdminRole = () => {
  const navigate = useNavigate();
  const userData = useAtomValue(userDataAtom);

  return (
    <>
      {!userData && <ModalLoader />}
      
      {userData && isUserAdmin(userData?.role) ? (
        <Outlet />
      ) : (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Accès non autorisé</div>
            <div id="pop-up-text-container">
              Vous n'avez pas les habilitations.
            </div>

            <div>
              <button
                onClick={() => {
                  navigate("/user-dashboard");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NeedAnAdminRole;
