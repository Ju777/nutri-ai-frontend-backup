import React from "react";
import PropTypes from "prop-types";

import ModalLoader from "../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import RecipeCard from "./RecipeCard";
import RecipesEmptyState from "./RecipesEmptyState";

const RecipesListContainer = ({
  isLoading,
  error,
  setErrorPopup,
  errorMessage,
  recipes,
  setRecipesList,
}) => {
  if (isLoading) {
    return <ModalLoader />;
  }

  if (error) {
    return (
      <PopUpInfo
        popUpTitle="Erreur"
        popUpText={errorMessage}
        setDisplayPopUp={setErrorPopup}
      />
    );
  }

  if (!recipes || recipes.length === 0) {
    return <RecipesEmptyState />;
  }

  return (
    <div className="space-y-4 mt-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          setRecipesList={setRecipesList}
        />
      ))}
    </div>
  );
};

RecipesListContainer.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  error: PropTypes.bool,
  errorMessage: PropTypes.string,
  setErrorPopup: PropTypes.func.isRequired,
  recipes: PropTypes.array,
  setRecipesList: PropTypes.func.isRequired,
};

export default RecipesListContainer;
