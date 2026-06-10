import React from "react";

const RecipeCardBody = ({ open, recipe }) => {
  return (
    <div
      className={`
        overflow-hidden
        transition-all duration-300 ease-in-out
        ${open ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}
      `}
    >
      <div className="px-4 py-4 space-y-4 text-sm text-gray-700">
        <div>
          <p className="font-semibold text-green-900">Bénéfices</p>
          <p>{recipe.positives}</p>
        </div>

        <div>
          <p className="font-semibold text-green-900">Points négatifs</p>
          <p>{recipe.negatives}</p>
        </div>

        <div>
          <p className="font-semibold text-green-900">Portions</p>
          <p>{recipe.people_number} personnes</p>
        </div>

        <div>
          <p className="font-semibold text-green-900">Ingrédients</p>
          <ul className="list-disc pl-5 space-y-1">
            {recipe.ingredients?.map((i) => (
              <li key={`${recipe.id}-ing-${i.name}`}>
                {i.name} — {i.quantity}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-green-900">Matériel</p>
          <ul className="list-disc pl-5 space-y-1">
            {recipe.equipment?.map((e) => (
              <li key={`${recipe.id}-eq-${e}`}>
                {e}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-green-900">Préparation</p>
          <ol className="list-decimal pl-5 space-y-1">
            {recipe.recipe_execution?.map((step, idx) => (
              <li key={`${recipe.id}-step-${idx}`}>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeCardBody;