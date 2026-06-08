import React, { useEffect, useState } from "react";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { useAtomValue, useSetAtom } from "jotai";
import RecipeSummary from "./components/RecipeSummary";
import {
  // askForRecipe,
  getRecipesListForCurrentUser,
} from "../../../utils/functions/functionsForUserRecipesManagement";
// import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";
import ModalLoader from "../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { nanoid } from "nanoid";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDropupCircle,
} from "react-icons/io";
import AskForARecipeForm from "./components/AskForARecipeForm";
// import ResearchRecipesForm from "./components/SearchRecipesForm";
import SearchRecipesForm from "./components/SearchRecipesForm";
import CallGPTTests from "./components/CallGPTTests";
import { recipesListAtom } from "../../../atoms/UserRecipesAtom";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);
  // const [recipesList, setRecipesList] = useState([]);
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

  const [recipesListSortingType, setRecipesListSortingType] =
    useState("created_at");
  const [recipesListSortingDirection, setRecipesListSortingDirection] =
    useState("desc");

  useEffect(() => {
    getRecipesListForCurrentUser(
      recipesListSortingType,
      recipesListSortingDirection,
      userData?.id,
      setRecipesList,
      setDisplayLoader,
      setGetRecipeListError,
      setDisplayGetRecipeListErrorPopUp,
    );
  }, [userData?.id, recipesListSortingType, recipesListSortingDirection]);

  return (
    <>
      {(displayLoader || !userData) && <ModalLoader />}
      <div>
        <h1>Mes recettes</h1>
      </div>
      <AskForARecipeForm
        userDish={userDish}
        setUserDish={setUserDish}
        setAskForRecipeError={setAskForRecipeError}
        setRecipesList={setRecipesList}
        setDisplayAskForRecipeError={setDisplayAskForRecipeError}
        setDisplayLoader={setDisplayLoader}
      />

      {/* <SearchRecipesForm /> */}

      {/* <CallGPTTests /> */}

      <div className="recipes-list-container-header">
        <div>
          Nom{" "}
          <IoIosArrowDropupCircle
            onClick={() => {
              setRecipesListSortingType("title");
              setRecipesListSortingDirection("asc");
            }}
          />{" "}
          <IoIosArrowDropdownCircle
            onClick={() => {
              setRecipesListSortingType("title");
              setRecipesListSortingDirection("desc");
            }}
          />
        </div>
        <div>
          Date de création{" "}
          <IoIosArrowDropupCircle
            onClick={() => {
              setRecipesListSortingType("created_at");
              setRecipesListSortingDirection("asc");
            }}
          />{" "}
          <IoIosArrowDropdownCircle
            onClick={() => {
              setRecipesListSortingType("created_at");
              setRecipesListSortingDirection("desc");
            }}
          />
        </div>
      </div>

      <div>
        {recipesList?.length === 0 ? (
          <span>Aucune recette enregistrée.</span>
        ) : (
          recipesList?.map((recipe, index) => (
            <RecipeSummary
              key={nanoid()}
              recipe={recipe}
              setRecipesList={setRecipesList}
              index={index}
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
          popUpTitle="Erreur de récupération des données"
          popUpText={askForRecipeError}
          setDisplayPopUp={setDisplayAskForRecipeError}
        />
      )}
    </>
  );
};

export default RecipesList;
