import { atom } from "jotai";

export const recipesListSortingTypeAtom = atom("title");
export const recipesListSortingDirectionAtom = atom("asc");
export const isRecipeResearchOnAtom = atom(false);
export const recipesListAtom = atom([]);
export const isRecipesResearchOnAtom = atom(false);
