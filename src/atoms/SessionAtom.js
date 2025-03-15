import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import Cookies from "js-cookie";

export const isUserConnectedAtom = atom(
  Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION)
);
export const userDataAtom = atomWithStorage("userData", null);
