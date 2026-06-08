import React, { useState } from "react";
import PropTypes from "prop-types";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipesManagement";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { MdDelete } from "react-icons/md";
import Button from "../../../../shared/UI/Button/Button";
import { dateTimeOptions } from "../../../../utils/constants/constants";
import { card } from "../../../../styles/designSystem";

const RecipeCard = ({ recipe, setRecipesList }) => {
  const userData = useAtomValue(userDataAtom);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <>
      {loading && <ModalLoader />}
      {/* CARD ROOT */}
      <div className={card.base}>
        {/* CARD HEADER */}
        <div className={card.header}>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 text-left font-semibold text-green-900 hover:text-green-700 transition"
          >
            {recipe.title}

            <span className="text-xs text-gray-400">{open ? "▲" : "▼"}</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">
              {new Date(recipe.created_at).toLocaleString(
                "fr-FR",
                dateTimeOptions,
              )}
            </span>

            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-red-500 hover:text-red-700 transition"
              aria-label="Supprimer la recette"
            >
              <MdDelete />
            </button>
          </div>
        </div>

        {/* DETAILS */}
        <div
          className={`grid transition-all duration-300 ease-in-out overflow-hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className={card.body}>
            <div className="overflow-hidden space-y-3 text-sm">
              <div>
                <p className="font-semibold text-green-900">Bénéfices :</p>
                <p className="text-gray-600">{recipe.positives}</p>
              </div>

              <div>
                <p className="font-semibold text-green-900">
                  Points négatifs :
                </p>
                <p className="text-gray-600">{recipe.negatives}</p>
              </div>

              <div>
                <p className="font-semibold text-green-900">Portions :</p>
                <p className="text-gray-600">
                  Pour {recipe.people_number} personnes
                </p>
              </div>

              <div>
                <p className="font-semibold text-green-900">Ingrédients :</p>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {recipe.ingredients?.map((i) => (
                    <li key={`${recipe.id}-${i.name}`}>
                      {i.name} — {i.quantity}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-green-900">Matériel :</p>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {recipe.equipment?.map((e) => (
                    <li key={`${recipe.id}-${e}`}>{e}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-green-900">Préparation :</p>
                <ol className="list-disc pl-5 text-gray-600 space-y-1">
                  {recipe.recipe_execution?.map((step, idx) => (
                    <li key={`${recipe.id}-step-${idx}`}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DELETE MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-bold mb-3">Supprimer la recette ?</h3>

            <p className="text-sm mb-5">Cette action est irréversible.</p>

            <div className="flex justify-end gap-3">
              <Button
                variant="danger"
                onClick={() => {
                  deleteRecipe(
                    userData.id,
                    recipe.id,
                    setRecipesList,
                    setLoading,
                    setError,
                    setShowError,
                  );
                }}
              >
                Oui
              </Button>

              <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
                Non
              </Button>
            </div>
          </div>
        </div>
      )}

      {showError && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={error}
          setDisplayPopUp={setShowError}
        />
      )}
    </>
  );
};

RecipeCard.propTypes = {
  recipe: PropTypes.object.isRequired,
  setRecipesList: PropTypes.func.isRequired,
};

export default RecipeCard;
