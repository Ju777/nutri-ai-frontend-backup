import React, { useState } from "react";
import PropTypes from "prop-types";

const Recipe = ({ key, recipe }) => {
  const [displayRecipeDetails, setDisplayRecipeDetails] = useState(false);
  return (
    <>
      <div>
        <button onClick={() => setDisplayRecipeDetails(true)}>Voir</button>
        {recipe.created_at} - {recipe.title}
      </div>

      {displayRecipeDetails && (
        <div>
          {recipe.created_at} : {recipe.ingredients.join(", ")}
          <br />
          {recipe.equipment.join(", ")}
          <button onClick={() => setDisplayRecipeDetails(false)}>X</button>
        </div>
      )}
    </>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
Recipe.propTypes = {
  key: PropTypes.func.isRequired,
  recipe: PropTypes.func.isRequired,
};

export default Recipe;
