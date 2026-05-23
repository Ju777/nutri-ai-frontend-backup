import React from "react";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import { useAtomValue } from "jotai";
import Cookies from "js-cookie";

const CallGPTTests = () => {
  const userData = useAtomValue(userDataAtom);

  const callGPTNow = () => {
    fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userData?.id}/recipes/design_gpt_model_call`,
      {
        method: "POST",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION,
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipe: {
            title: "recette-test",
          },
        }),
      },
    );
  };
  return (
    <div>
      <button onClick={() => callGPTNow()}>Call GPT Tests</button>
    </div>
  );
};

export default CallGPTTests;
