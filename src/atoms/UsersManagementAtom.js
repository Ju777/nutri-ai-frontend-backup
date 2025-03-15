import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const usersListAtom = atom([]);
// The atom is not used any more to store de sorting options. Let's see if we get it backe later.
export const usersListSortingTypeAtom = atomWithStorage(
  "users-list-sorting-type",
  "id"
);
export const usersListSortingDirectionAtom = atomWithStorage(
  "users-list-sorting-direction",
  "asc"
);
export const isResearchOnAtom = atom(false);
