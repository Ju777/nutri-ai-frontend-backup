import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils"
// import { isSessionActive } from "../utils/functions/functionsForSessionManagement";

export const isUserConnectedAtom = atom(false);
export const userDataAtom = atomWithStorage("userData", null);
