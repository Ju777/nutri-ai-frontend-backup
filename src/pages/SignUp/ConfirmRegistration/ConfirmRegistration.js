import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmAccount } from "../../../utils/functions/functionsForSessionManagement";
import Loader from "../../../shared/Loader/Loader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";

const ConfirmRegistration = () => {
  const token = useParams().token;

  const [confirmationResult, setConfirmationResult] = useState("not confirmed");
  const [displayConfirmationResult, setDisplayConfirmationResult] =
    useState(false);

  const [confirmationErrorMessage, setConfirmationErrorMessage] =
    useState(null);

  const [showLoader, setShowLoader] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      <h1>Page de confirmation de l'inscription</h1>

      {confirmationResult !== "confirmed" ? (
        showLoader ? (
          <Loader />
        ) : (
          <div>
            <button
              onClick={() =>
                confirmAccount(
                  token,
                  setConfirmationResult,
                  setDisplayConfirmationResult,
                  setConfirmationErrorMessage,
                  setShowLoader
                )
              }
            >
              Je valide !
            </button>
          </div>
        )
      ) : (
        <div>
          <button onClick={() => navigate("/login")}>Connexion</button>
        </div>
      )}

      {confirmationResult === "confirmed" && displayConfirmationResult && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Félicitations !</div>
            <div id="pop-up-text-container">
              Inscription validée, vous pouvez vous connecter.
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayConfirmationResult(false);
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

      {confirmationResult === "not confirmed" && displayConfirmationResult && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={confirmationErrorMessage}
          setDisplayPopUp={setDisplayConfirmationResult}
        />
      )}
    </>
  );
};

export default ConfirmRegistration;
