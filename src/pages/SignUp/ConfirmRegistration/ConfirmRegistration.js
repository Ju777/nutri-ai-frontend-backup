import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmAccount } from "../../../utils/functions/functionsForSessionManagement";
import PopUps from "../../../shared/PopUps/PopUps";

const ConfirmRegistration = () => {
  const token = useParams().token;

  const [confirmationResult, setConfirmationResult] = useState("not confirmed");
  const [displayConfirmationResult, setDisplayConfirmationResult] =
    useState(false);

  const navigate = useNavigate();

  return (
    <>
      <h1>Page de confirmation de l'inscription</h1>

      {confirmationResult !== "confirmed" ? (
        <div>
          <button
            onClick={() =>
              confirmAccount(
                token,
                setConfirmationResult,
                setDisplayConfirmationResult,
                navigate
              )
            }
          >
            Je valide !
          </button>
        </div>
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
          popUpText="Une erreur s'est produite, écrivez à notre_email@mail.com si le problème persiste."
          setDisplayPopUp={setDisplayConfirmationResult}
        />
      )}
    </>
  );
};

export default ConfirmRegistration;
