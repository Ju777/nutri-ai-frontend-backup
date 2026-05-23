import React from "react";
import { cleanInput } from "../../../../utils/functions/functionsForFormsInputsManagement";
import { askForRecipe } from "../../../../utils/functions/functionsForUserRecipesManagement";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import PropTypes from "prop-types";

const AskForARecipeForm = ({
  userDish,
  setUserDish,
  setAskForRecipeError,
  setRecipesList,
  setDisplayAskForRecipeError,
  setDisplayLoader,
}) => {
  const userData = useAtomValue(userDataAtom);

  const handleSubmit = (e) => {
    e.preventDefault();

    setUserDish(cleanInput(e.target.dish.value));

    askForRecipe(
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
    <div>
      {" "}
      <h2>
        <label htmlFor="dish">Nouvelle recette {userDish || ""}</label>
      </h2>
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
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
AskForARecipeForm.propTypes = {
  userDish: PropTypes.object.isRequired,
  setUserDish: PropTypes.func.isRequired,
  setAskForRecipeError: PropTypes.func.isRequired,
  setRecipesList: PropTypes.func.isRequired,
  setDisplayAskForRecipeError: PropTypes.func.isRequired,
  setDisplayLoader: PropTypes.func.isRequired,
};

export default AskForARecipeForm;
