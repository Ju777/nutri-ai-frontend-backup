import React, { useState } from "react";
import { getAnswerFromAI } from "../../utils/functions/functionsForAIManagement";
import { cleanInput } from "../../utils/functions/functionsForFormsInputsManagement";
import { nanoid } from "nanoid";

const Tests = () => {
  const [positives, setPositives] = useState([]);
  const [negatives, setNegatives] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [peopleNumber, setPeopleNumber] = useState(null);
  const [receipeExecution, setReceipeExecution] = useState([]);
  const [userDish, setUserDish] = useState("");

  return (
    <>
      <div className="page-title-container">
        <h1>Zone de test</h1>
      </div>

      <div>
        {" "}
        <h1>
          <label htmlFor="user-dish">
            Quel plat souhaites-tu rendre plus sain ? {userDish || ""}
          </label>
        </h1>
        <div>
          <input
            id="user-dish"
            type="text"
            style={{ color: "black" }} // La couleur du texte est spécifiée ici
            placeholder="Plat ou lien vers une recette"
            value={userDish} // Liaison entre l'état et l'input
            onChange={(e) => setUserDish(cleanInput(e.target.value))} // Met à jour l'état lorsqu'on tape
          />
          <button
            onClick={() =>
              getAnswerFromAI(
                setPositives,
                setNegatives,
                setIngredients,
                setEquipments,
                setPeopleNumber,
                setReceipeExecution,
                userDish
              )
            }
          >
            GO
          </button>
        </div>
      </div>

      <div>
        <div>
          <h1>Analyse de ta recette</h1>
          <div>
            <h2>Les +</h2>
          </div>
          <ul>
            {positives?.map((positive) => (
              <li key={nanoid()}>{positive}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Les -</h2>
        </div>
        <div>
          <ul>
            {negatives?.map((negative) => (
              <li key={nanoid()}>{negative}</li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h1>
            Version saine de ta recette pour {peopleNumber || ""} personnes{" "}
          </h1>
        </div>

        <div>
          <div>
            <h2>Liste des ingrédients</h2>
          </div>
          <ul>
            {ingredients?.map((ingredient) => (
              <li key={nanoid()}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <div>
            <h2>Le matériel nécessaire</h2>
          </div>
          <ul>
            {equipments?.map((equipment) => (
              <li key={nanoid()}>{equipment}</li>
            ))}
          </ul>
        </div>

        <div>
          <div>
            <h2>La recette</h2>
          </div>
          <div>
            {receipeExecution?.map((step) => (
              <li key={nanoid()}>{step}</li>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Tests;
