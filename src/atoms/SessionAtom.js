import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const isUserConnectedAtom = atom(false);
export const userDataAtom = atomWithStorage("userData", null);
