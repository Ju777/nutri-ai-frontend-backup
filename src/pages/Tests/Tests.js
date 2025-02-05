import React, { useState } from "react";
import { getAnswerFromAI } from "../../utils/functions/functionsForAIManagement";
import { cleanInput } from "../../utils/functions/functionsForFormsInputsManagement";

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
            Quel plat souhaites-tu rendre plus sain ? {userDish && userDish}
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
            {positives &&
              positives.map((positive, index) => (
                <li key={index}>{positive}</li>
              ))}
          </ul>
        </div>

        <div>
          <h2>Les -</h2>
        </div>
        <div>
          <ul>
            {negatives &&
              negatives.map((negative, index) => (
                <li key={index}>{negative}</li>
              ))}
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h1>
            Version saine de ta recette pour {peopleNumber && peopleNumber}{" "}
            personnes{" "}
          </h1>
        </div>

        <div>
          <div>
            <h2>Liste des ingrédients</h2>
          </div>
          <ul>
            {ingredients &&
              ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
          </ul>
        </div>

        <div>
          <div>
            <h2>Le matériel nécessaire</h2>
          </div>
          <ul>
            {equipments &&
              equipments.map((equipment, index) => (
                <li key={index}>{equipment}</li>
              ))}
          </ul>
        </div>

        <div>
          <div>
            <h2>La recette</h2>
          </div>
          <div>
            {receipeExecution &&
              receipeExecution.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Tests;
