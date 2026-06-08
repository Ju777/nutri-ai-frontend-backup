// import React, { useState } from "react";
// import { cleanInput } from "../../../../utils/functions/functionsForFormsInputsManagement";
// import { researchInUsersRecipes } from "../../../../utils/functions/functionsForUserRecipesManagement";
// import { useAtomValue, useSetAtom } from "jotai";
// import {
//   recipesListSortingDirectionAtom,
//   recipesListSortingTypeAtom,
//   recipesListAtom,
// } from "../../../../atoms/UserRecipesAtom";

// const SearchRecipesForm = () => {
//   const [researchedString, setResearchedString] = useState("");
//   const recipesListSortingType = useAtomValue(recipesListSortingTypeAtom);
//   const recipesListSortingDirection = useAtomValue(
//     recipesListSortingDirectionAtom,
//   );
//   const setRecipesList = useSetAtom(recipesListAtom);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const value = cleanInput(e.target.research.value);
//     setResearchedString(value);

//     researchInUsersRecipes(
//       value,
//       recipesListSortingType,
//       recipesListSortingDirection,
//       setRecipesList,
//     );
//   };

//   return (
//     <div>
//       {" "}
//       <form onSubmit={(e) => handleSubmit(e)}>
//         <div>
//           <input
//             id="research"
//             name="research"
//             type="text"
//             required
//             className="font-black"
//             placeholder="Recherche"
//             value={researchedString}
//             onChange={(e) => setResearchedString(cleanInput(e.target.value))} // Met à jour l'état lorsqu'on tape
//           />
//           <button type="submit">GO</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SearchRecipesForm;
