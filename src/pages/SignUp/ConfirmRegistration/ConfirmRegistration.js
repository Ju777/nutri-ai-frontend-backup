import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmAccount } from "../../../utils/functions/functionsForSessionManagement";
import PopUps from "../../../shared/PopUps/PopUps";
import ClipLoader from "react-spinners/ClipLoader";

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
          <ClipLoader
            color={"#FFFFFF"}
            loading={true}
            // cssOverride={override}
            size={35}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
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
        <PopUps
          popUpTitle="Félicitations !"
          popUpText="Inscription validée, vous pouvez vous connecter."
          setDisplayPopUp={setDisplayConfirmationResult}
        />
      )}

      {confirmationResult === "not confirmed" && displayConfirmationResult && (
        <PopUps
          popUpTitle="Erreur"
          popUpText={confirmationErrorMessage}
          setDisplayPopUp={setDisplayConfirmationResult}
        />
      )}
    </>
  );
};

export default ConfirmRegistration;
