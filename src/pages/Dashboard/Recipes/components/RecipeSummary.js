import React, { useState } from "react";
import PropTypes from "prop-types";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipes";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";

const Recipe = ({ recipe, setRecipesList }) => {
  const [displayRecipeDetails, setDisplayRecipeDetails] = useState(false);
  const userData = useAtomValue(userDataAtom);

  const [
    displayDeleteRecipeConfirmationPopUp,
    setDisplayDeleteRecipeConfirmationPopUp,
  ] = useState(false);

  const handleDeleteRecipe = () => {
    deleteRecipe(userData.id, recipe.id, setRecipesList);
  };

  return (
    <>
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
                  handleDeleteRecipe();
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
    </>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
Recipe.propTypes = {
  recipe: PropTypes.func.isRequired,
  setRecipesList: PropTypes.func.isRequired,
};

export default Recipe;
