import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils"
import { isUserConnected } from "../utils/functions/functionsForSessionManagement";

export const isUserConnectedAtom = atom(isUserConnected());
export const userDataAtom = atomWithStorage("userData", null);
