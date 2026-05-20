import React, { useState } from "react";
import { cleanInput } from "../../../../utils/functions/functionsForFormsInputsManagement";
import { researchInUsersRecipes } from "../../../../utils/functions/functionsForUserRecipesManagement";
import { useAtomValue } from "jotai";
import {
  recipesListSortingDirectionAtom,
  recipesListSortingTypeAtom,
} from "../../../../atoms/UserRecipesAtom";

const SearchRecipesForm = () => {
  const [researchedString, setResearchedString] = useState(null);
  const recipesListSortingType = useAtomValue(recipesListSortingTypeAtom);
  const recipesListSortingDirection = useAtomValue(
    recipesListSortingDirectionAtom
  );
  const handleSubmit = (e) => {
    e.preventDefault();

    setResearchedString(cleanInput(e.target.research.value));
    // alert(researchedRecipe)
    researchInUsersRecipes(
      researchedString,
      //  setUsersList,
      recipesListSortingType,
      recipesListSortingDirection,
      // setLoadingErrorMessage,
      // setDisplayLoadingDataErrorPopUp,
      // setDisplayLoader
      setResearchedString
    );
  };

  return (
    <div>
      {" "}
      <form onSubmit={(e) => handleSubmit(e)}>
        <div>
          <input
            id="research"
            name="research"
            type="text"
            required
            className="font-black"
            placeholder="Recherche"
            value={researchedString}
            onChange={(e) => setResearchedString(cleanInput(e.target.value))} // Met à jour l'état lorsqu'on tape
          />
          <button type="submit">GO</button>
        </div>
      </form>
    </div>
  );
};

export default SearchRecipesForm;
