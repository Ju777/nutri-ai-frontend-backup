import React, { useState } from "react";
import PropTypes from "prop-types";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipesManagement";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { nanoid } from "nanoid";
import { MdDelete } from "react-icons/md";
import { dateTimeOptions } from "../../../../utils/constants/constants";

const Recipe = ({ key, recipe, setRecipesList, index }) => {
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

      <div className="recipes-list-container-header">
        <div>
          <button
            onClick={() => setDisplayRecipeDetails(!displayRecipeDetails)}
          >
            {recipe.title}{" "}
            {displayRecipeDetails && <button>X</button>}
          </button>
        </div>

        <div>
          {new Date(recipe.created_at).toLocaleString("fr-FR", dateTimeOptions)}
          <button onClick={() => setDisplayDeleteRecipeConfirmationPopUp(true)}>
            <MdDelete />
          </button>
        </div>
      </div>

      {displayRecipeDetails && (
        <div>
          <div>
            <strong>Date :</strong> {recipe.created_at}
          </div>

          <div>
            <strong>Les bienfaits de cette recette alternative : </strong>
            {recipe.positives}
          </div>
          <div>
            <strong>Les problèmes de la recette originale : </strong>
            {recipe.negatives}
          </div>

          <div>
            <strong>Portions :</strong> pour {recipe.people_number} personnes
          </div>
          <div>
            <strong>Ingrédients :</strong>
            <ol>
              {recipe.ingredients.map((ingredient) => (
                <li key={nanoid()}>
                  {ingredient.name} : {ingredient.quantity}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <strong>Matériel :</strong>
            <ul>
              {recipe.equipment.map((equipment) => (
                <li key={nanoid()}>{equipment}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong>Préparation :</strong>
            <ol>
              {recipe.recipe_execution.map((step, index) => (
                <li key={nanoid()}>{step}</li>
              ))}
            </ol>
          </div>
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
  key: PropTypes.object.isRequired,
  recipe: PropTypes.object.isRequired,
  setRecipesList: PropTypes.func.isRequired,
  index: PropTypes.object.isRequired,
};

export default Recipe;
