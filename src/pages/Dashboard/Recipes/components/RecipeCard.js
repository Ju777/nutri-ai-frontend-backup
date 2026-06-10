import React, { useState } from "react";
import PropTypes from "prop-types";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import { deleteRecipe } from "../../../../utils/functions/functionsForUserRecipesManagement";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import RecipeCardHeader from "./RecipeCardHeader";
import RecipeCardBody from "./RecipeCardBody";
import RecipeDeleteModal from "./RecipeDeleteModal";
import { card } from "../../../../styles/designSystem";

const RecipeCard = ({ recipe, setRecipesList }) => {
  const userData = useAtomValue(userDataAtom);

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(false);

  /**
   * V4 improvement: optimistic delete
   */
  const handleDelete = async () => {
    setLoading(true);

    await deleteRecipe(
      userData.id,
      recipe.id,
      (prev) => {
        // optimistic UI update
        setRecipesList(prev.filter((r) => r.id !== recipe.id));
      },
      setLoading,
      setError,
      setShowError
    );
  };

  return (
    <>
      {/* CARD */}
      <div
        className={`${card.base} transform transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
      >
        <RecipeCardHeader
          recipe={recipe}
          open={open}
          setOpen={setOpen}
          setConfirmDelete={setConfirmDelete}
        />

        <RecipeCardBody open={open} recipe={recipe} />
      </div>

      {/* DELETE MODAL */}
      {confirmDelete && (
        <RecipeDeleteModal
          onCancel={() => setConfirmDelete(false)}
          onConfirm={handleDelete}
        />
      )}

      {/* ERROR */}
      {showError && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={error}
          setDisplayPopUp={setShowError}
        />
      )}

      {loading && <ModalLoader />}
    </>
  );
};

RecipeCard.propTypes = {
  recipe: PropTypes.object.isRequired,
  setRecipesList: PropTypes.func.isRequired,
};

export default RecipeCard;