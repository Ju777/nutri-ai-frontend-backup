import React, { useEffect, useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { recipesListAtom } from "../../../atoms/UserRecipesAtom";

import ModalLoader from "../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";

import AskForARecipeForm from "./components/AskForARecipeForm";
import RecipesListHeader from "./components/RecipesListHeader";
import RecipesEmptyState from "./components/RecipesEmptyState";
import RecipeCard from "./components/RecipeCard";

import {
  getRecipesListForCurrentUser,
} from "../../../utils/functions/functionsForUserRecipesManagement";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);
  const recipesList = useAtomValue(recipesListAtom);
  const setRecipesList = useSetAtom(recipesListAtom);

  const [userDish, setUserDish] = useState("");

  const [displayLoader, setDisplayLoader] = useState(false);

  const [getRecipeListError, setGetRecipeListError] = useState(null);
  const [displayGetRecipeListErrorPopUp, setDisplayGetRecipeListErrorPopUp] =
    useState(false);

  const [askForRecipeError, setAskForRecipeError] = useState(null);
  const [displayAskForRecipeError, setDisplayAskForRecipeError] =
    useState(false);

  const [sortingType, setSortingType] = useState("created_at");
  const [sortingDirection, setSortingDirection] = useState("desc");

  const updateSorting = (type, direction) => {
    setSortingType(type);
    setSortingDirection(direction);
  };

  const isActiveSort = (type, direction) =>
    sortingType === type && sortingDirection === direction;

  useEffect(() => {
    if (!userData?.id) return;

    getRecipesListForCurrentUser(
      sortingType,
      sortingDirection,
      userData.id,
      setRecipesList,
      setDisplayLoader,
      setGetRecipeListError,
      setDisplayGetRecipeListErrorPopUp
    );
  }, [
    userData?.id,
    sortingType,
    sortingDirection,
    setRecipesList,
  ]);

  const isLoading = displayLoader || !userData;

  return (
    <>
      {isLoading && <ModalLoader />}

      <h1 className="text-2xl font-bold mb-6">Mes recettes</h1>

      <AskForARecipeForm
        userDish={userDish}
        setUserDish={setUserDish}
        setAskForRecipeError={setAskForRecipeError}
        setRecipesList={setRecipesList}
        setDisplayAskForRecipeError={setDisplayAskForRecipeError}
        setDisplayLoader={setDisplayLoader}
      />

      <RecipesListHeader
        onSort={updateSorting}
        isActiveSort={isActiveSort}
      />

      <div className="mt-6 space-y-4">
        {!recipesList || recipesList.length === 0 ? (
          <RecipesEmptyState />
        ) : (
          recipesList.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              setRecipesList={setRecipesList}
            />
          ))
        )}
      </div>

      {displayGetRecipeListErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={getRecipeListError}
          setDisplayPopUp={setDisplayGetRecipeListErrorPopUp}
        />
      )}

      {displayAskForRecipeError && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={askForRecipeError}
          setDisplayPopUp={setDisplayAskForRecipeError}
        />
      )}
    </>
  );
};

export default RecipesList;