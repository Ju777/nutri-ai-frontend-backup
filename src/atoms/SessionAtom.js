import { atom } from "jotai";
import { isUserConnected } from "../utils/functions/functionsForSessionManagement";

export const isUserConnectedAtom = atom(isUserConnected());
