import React, { useEffect, useState } from "react";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { useAtomValue } from "jotai";
import RecipeSummary from "./components/RecipeSummary";
import { getAllRecipesForCurrentUser } from "../../../utils/functions/functionsForUserRecipes";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);
  const [recipesList, setRecipesList] = useState([]);

  useEffect(() => {
    getAllRecipesForCurrentUser(userData?.id, setRecipesList);
  }, [userData.id]);

  return (
    <>
      <div>Mes recettes</div>

      <div>
        <button>trouver une recette</button>
      </div>

      {/* {recipesList && ( */}
      <div>
        {recipesList?.map((recipe) => (
          <RecipeSummary
            key={recipe.id}
            recipe={recipe}
            setRecipesList={setRecipesList}
          />
        ))}

        {recipesList.length === 0 && "Aucune recette enregistrée."}
      </div>
      {/* )} */}
    </>
  );
};

export default RecipesList;
