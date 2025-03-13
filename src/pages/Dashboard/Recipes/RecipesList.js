import React, { useEffect, useState } from "react";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { useAtomValue } from "jotai";
import RecipeSummary from "./components/RecipeSummary";
import {
  askForRecipe,
  getRecipesListForCurrentUser,
} from "../../../utils/functions/functionsForUserRecipesManagement";
import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";
import ModalLoader from "../../../shared/Loader/ModalLoader";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";

const RecipesList = () => {
  const userData = useAtomValue(userDataAtom);
  const [recipesList, setRecipesList] = useState([]);
  const [positives, setPositives] = useState([]);
  const [negatives, setNegatives] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [peopleNumber, setPeopleNumber] = useState(null);
  const [recipeExecution, setRecipeExecution] = useState([]);
  const [userDish, setUserDish] = useState("");
  const [displayLoader, setDisplayLoader] = useState(false);
  const [getRecipeListError, setGetRecipeListError] = useState(null);
  const [displayGetRecipeListErrorPopUp, setDisplayGetRecipeListErrorPopUp] =
    useState(false);
  const [askForRecipeError, setAskForRecipeError] = useState(null);
  const [displayAskForRecipeError, setDisplayAskForRecipeError] =
    useState(false);

  useEffect(() => {
    getRecipesListForCurrentUser(
      userData?.id,
      setRecipesList,
      setDisplayLoader,
      setGetRecipeListError,
      setDisplayGetRecipeListErrorPopUp
    );
  }, [userData.id]);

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
      {displayLoader && <ModalLoader />}

      <div>Mes recettes</div>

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
              value={userDish} // Liaison entre l'état et l'input
              onChange={(e) => setUserDish(cleanInput(e.target.value))} // Met à jour l'état lorsqu'on tape
            />
            <button type="submit">GO</button>
          </div>
        </form>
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

        {recipesList?.length === 0 && "Aucune recette enregistrée."}
      </div>
      {/* )} */}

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
