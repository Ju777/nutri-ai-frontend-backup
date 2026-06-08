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

      {/* CARD HEADER */}
      <div className="flex items-center justify-between py-3 border-b border-green-900/10">
        <button
          type="button"
          className="text-left font-semibold hover:text-green-700 transition"
          onClick={() => setOpen(!open)}
        >
          {recipe.title}
        </button>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            {new Date(recipe.created_at).toLocaleString(
              "fr-FR",
              dateTimeOptions,
            )}
          </span>

          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="text-red-600 hover:text-red-800 transition"
            aria-label="Supprimer"
          >
            <MdDelete />
          </button>
        </div>
      </div>

      {/* DETAILS */}
      {open && (
        <div className="py-4 space-y-3 text-sm">
          <div>
            <strong>Bénéfices :</strong> {recipe.positives}
          </div>

          <div>
            <strong>Points négatifs :</strong> {recipe.negatives}
          </div>

          <div>
            <strong>Portions :</strong> {recipe.people_number}
          </div>

          <div>
            <strong>Ingrédients :</strong>
            <ul className="list-disc pl-5">
              {recipe.ingredients?.map((i) => (
                <li key={`${recipe.id}-${i.name}`}>
                  {i.name} — {i.quantity}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Matériel :</strong>
            <ul className="list-disc pl-5">
              {recipe.equipment?.map((e) => (
                <li key={`${recipe.id}-${e}`}>{e}</li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Préparation :</strong>
            <ol className="list-decimal pl-5">
              {recipe.recipe_execution?.map((step, idx) => (
                <li key={`${recipe.id}-step-${idx}`}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-background p-6 rounded-xl w-full max-w-md">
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
