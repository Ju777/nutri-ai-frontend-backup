import React, { useState } from "react";
import PropTypes from "prop-types";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipes";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";

const Recipe = ({ recipe, setRecipesList }) => {
  const [displayRecipeDetails, setDisplayRecipeDetails] = useState(false);
  const userData = useAtomValue(userDataAtom);

  const [
    displayDeleteRecipeConfirmationPopUp,
    setDisplayDeleteRecipeConfirmationPopUp,
  ] = useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);
  const [deleteRecipeError, setDeleteRecipeError] = useState(null);
  const [displayDeleteRecipeErrorPopUp, setDisplayDeleteRecipeErrorPopUp] =
    useState(false);

  return (
    <>
      {displayLoader && <ModalLoader />}

      <div>
        {displayRecipeDetails ? (
          <button onClick={() => setDisplayRecipeDetails(false)}>X</button>
        ) : (
          <button onClick={() => setDisplayRecipeDetails(true)}>Voir</button>
        )}
        {recipe.created_at} - {recipe.title}
        <button onClick={() => setDisplayDeleteRecipeConfirmationPopUp(true)}>
          SUPP
        </button>
      </div>

      {displayRecipeDetails && (
        <div>
          {recipe.created_at} : {recipe.ingredients.join(", ")}
          <br />
          {recipe.equipment.join(", ")}
        </div>
      )}

      {displayDeleteRecipeConfirmationPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Suppression du recette</div>
            <div id="pop-up-text-container">
              Cette suppression est irréversible. Poursuivre ?
            </div>

            <div>
              <button
                onClick={() => {
                  deleteRecipe(
                    userData.id,
                    recipe.id,
                    setRecipesList,
                    setDisplayLoader,
                    setDeleteRecipeError,
                    setDisplayDeleteRecipeErrorPopUp
                  );
                }}
                className="font-dark-blue1 background-color-green"
              >
                OUI
              </button>
              <button
                onClick={() => {
                  setDisplayDeleteRecipeConfirmationPopUp(false);
                }}
                className="font-dark-blue1 background-color-red"
              >
                NON
              </button>
            </div>
          </div>
        </div>
      )}

      {displayDeleteRecipeErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={deleteRecipeError}
          setDisplayPopUp={setDeleteRecipeError}
        />
      )}
    </>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
Recipe.propTypes = {
  recipe: PropTypes.func.isRequired,
  setRecipesList: PropTypes.func.isRequired,
};

export default Recipe;
