import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const usersListAtom = atom([]);
export const usersListSortingTypeAtom = atomWithStorage(
  "users-list-sorting-type",
  "id"
);
export const usersListSortingDirectionAtom = atomWithStorage(
  "users-list-sorting-direction",
  "asc"
);
export const isResearchOnAtom = atom(false);
// export const researchedStringAtom = atom(null);
