import React from "react";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { useAtomValue } from "jotai";
import RecipeSummary from "./components/RecipeSummary";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);

  return (
    <>
      <div>Mes recettes</div>

      <div>
        <button>trouver une recette</button>
      </div>

      {userData && (
        <div>
          {userData.recipes?.map((recipe) => (
            <RecipeSummary key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
};

export default RecipesList;
