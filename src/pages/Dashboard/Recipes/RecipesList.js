import React, { useEffect, useState } from "react";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { useAtomValue } from "jotai";
import RecipeSummary from "./components/RecipeSummary";
import {
  askForRecipe,
  getRecipesListForCurrentUser,
  sortRecipesByCreationDate,
  sortRecipesInAlphabeticalOrder,
} from "../../../utils/functions/functionsForUserRecipesManagement";
import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";
import ModalLoader from "../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { nanoid } from "nanoid";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDropupCircle,
} from "react-icons/io";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);
  const [recipesList, setRecipesList] = useState([]);
  const [userDish, setUserDish] = useState("");
  const [displayLoader, setDisplayLoader] = useState(false);
  const [getRecipeListError, setGetRecipeListError] = useState(null);
  const [displayGetRecipeListErrorPopUp, setDisplayGetRecipeListErrorPopUp] =
    useState(false);
  const [askForRecipeError, setAskForRecipeError] = useState(null);
  const [displayAskForRecipeError, setDisplayAskForRecipeError] =
    useState(false);

  const [recipesListSortingType, setRecipesListSortingType] = useState("created_at");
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
      setDisplayGetRecipeListErrorPopUp
    );
  }, [userData?.id, recipesListSortingType, recipesListSortingDirection]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setUserDish(cleanInput(e.target.dish.value));

    askForRecipe(
      // setPositives,
      // setNegatives,
      // setIngredients,
      // setEquipments,
      // setPeopleNumber,
      // setRecipeExecution,
      userData?.id,
      userDish,
      setAskForRecipeError,
      setDisplayAskForRecipeError,
      setDisplayLoader,
      setRecipesList
    );

    setUserDish("");
  };

  return (
    <>
      {(displayLoader || !userData) && <ModalLoader />}

      <div>
        {" "}
        <h1>
          <label htmlFor="user-dish">
            Quel plat souhaites-tu rendre plus sain ? {userDish || ""}
          </label>
        </h1>
        <form onSubmit={(e) => handleSubmit(e)}>
          <div>
            <input
              id="dish"
              name="dish"
              type="text"
              required
              className="font-black"
              placeholder="Plat ou lien vers une recette"
              value={userDish}
              onChange={(e) => setUserDish(cleanInput(e.target.value))} // Met à jour l'état lorsqu'on tape
            />
            <button type="submit">GO</button>
          </div>
        </form>
      </div>

      <div>Mes recettes</div>

      <div className="recipes-list-container-header">
        <div>
          Nom{" "}
          <IoIosArrowDropupCircle
            onClick={() => {setRecipesListSortingType("title") ; setRecipesListSortingDirection("asc")}}
          />{" "}
          <IoIosArrowDropdownCircle
            onClick={() => {setRecipesListSortingType("title") ; setRecipesListSortingDirection("desc")}}
            />
        </div>
        <div>
          Date de création{" "}
          <IoIosArrowDropupCircle
            onClick={() => {setRecipesListSortingType("created_at") ; setRecipesListSortingDirection("asc")}}
          />{" "}
          <IoIosArrowDropdownCircle
            onClick={() => {setRecipesListSortingType("created_at") ; setRecipesListSortingDirection("desc")}}
            />
        </div>
      </div>

      <div>
        {recipesList?.map((recipe, index) => (
          <RecipeSummary
            key={nanoid()}
            recipe={recipe}
            setRecipesList={setRecipesList}
            index={index}
          />
        ))}

        {recipesList?.length === 0 && "Aucune recette enregistrée."}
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
