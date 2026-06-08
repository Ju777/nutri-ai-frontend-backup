import React, { useState } from "react";
import PropTypes from "prop-types";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipesManagement";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { MdDelete } from "react-icons/md";
import { dateTimeOptions } from "../../../../utils/constants/constants";
import Button from "../../../../shared/UI/Button/Button";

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

      <div className="recipes-list-container-header">
        <div>
          <button
            onClick={() => setDisplayRecipeDetails(!displayRecipeDetails)}
            className="cursor-pointer hover:bg-green-500/5"
          >
            {recipe.title} {displayRecipeDetails && <span>×</span>}
          </button>
        </div>

        <div>
          {new Date(recipe.created_at).toLocaleString("fr-FR", dateTimeOptions)}

          <button
            type="button"
            onClick={() => setDisplayDeleteRecipeConfirmationPopUp(true)}
            className="text-red-600 hover:text-red-800 transition"
            aria-label="Supprimer la recette"
          >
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
            <strong>Les bienfaits :</strong> {recipe.positives}
          </div>

          <div>
            <strong>Les problèmes :</strong> {recipe.negatives}
          </div>

          <div>
            <strong>Portions :</strong> {recipe.people_number}
          </div>

          <div>
            <strong>Ingrédients :</strong>
            <ol>
              {recipe.ingredients.map((ingredient, idx) => (
                <li key={`${recipe.id}-ingredient-${ingredient.name}`}>
                  {ingredient.name} : {ingredient.quantity}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <strong>Matériel :</strong>
            <ul>
              {recipe.equipment.map((item, idx) => (
                <li key={`${recipe.id}-equipment-${item}`}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Préparation :</strong>
            <ol>
              {recipe.recipe_execution.map((step, idx) => (
                <li key={`${recipe.id}-step-${idx}`}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {displayDeleteRecipeConfirmationPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Suppression de la recette</div>
            <div id="pop-up-text-container">
              Cette action est irréversible. Continuer ?
            </div>

            <div>
              <Button
                variant="primary"
                onClick={() =>
                  deleteRecipe(
                    userData.id,
                    recipe.id,
                    setRecipesList,
                    setDisplayLoader,
                    setDeleteRecipeError,
                    setDisplayDeleteRecipeErrorPopUp,
                  )
                }
              >
                OUI
              </Button>

              <Button
                variant="danger"
                onClick={() => setDisplayDeleteRecipeConfirmationPopUp(false)}
              >
                NON
              </Button>
            </div>
          </div>
        </div>
      )}

      {displayDeleteRecipeErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={deleteRecipeError}
          setDisplayPopUp={setDisplayDeleteRecipeErrorPopUp}
        />
      )}
    </>
  );
};

Recipe.propTypes = {
  recipe: PropTypes.object.isRequired,
  setRecipesList: PropTypes.func.isRequired,
};

export default Recipe;
