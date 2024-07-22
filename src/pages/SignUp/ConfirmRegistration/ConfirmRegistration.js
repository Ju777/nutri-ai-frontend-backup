import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmAccount } from "../../../utils/functions/functionsForSessionManagement";
// import Loader from "../../../shared/Loader/Loader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../../shared/Loader/ModalLoader";

const ConfirmRegistration = () => {
  const token = useParams().token;

  const [confirmationResult, setConfirmationResult] = useState(null);
  const [displayConfirmationResult, setDisplayConfirmationResult] =
    useState(false);

  const [confirmationErrorMessage, setConfirmationErrorMessage] =
    useState(null);

  // const [showLoader, setShowLoader] = useState(false);
  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      {displayLoader && <ModalLoader />}
      <h1>Activation de votre compte</h1>

      <div
        onClick={() => {
          setDisplayLoader(true);
          confirmAccount(
            token,
            setConfirmationResult,
            setDisplayConfirmationResult,
            setConfirmationErrorMessage,
            setDisplayLoader
          );
        }}
      >
        <button>Je valide !</button>
      </div>

      {confirmationResult &&
        confirmationResult === "confirmed" &&
        displayConfirmationResult && (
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

      {confirmationResult &&
        confirmationResult === "not confirmed" &&
        displayConfirmationResult && (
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
