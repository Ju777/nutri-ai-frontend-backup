export const sendResetInstructions = (
  email,
  setDisplayResetInstructionsSentPopUp,
  setRequestResetPasswordErrorMessage,
  setDisplayRequestResetPasswordErrorPopUp,
  setDisplayLoader
) => {
  fetch(`${process.env.REACT_APP_BACKEND_URL}/users/password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ user: { email: email } }),
  })
    .then((response) => {
      if (response.ok) {
        setDisplayResetInstructionsSentPopUp(true);
      } else {
        setRequestResetPasswordErrorMessage(
          `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
        );
        setDisplayRequestResetPasswordErrorPopUp(true);
      }

      // return response.json();
    })
    .catch((error) => {
      console.error("sendResetInstructions -> ERROR:", error.message);
    })
    .finally(() => {
      setDisplayLoader(false);
    });
};

export const resetPassword = (
  token,
  password,
  setDisplayPasswordResetSuccessfullPopUp,
  setPasswordResetErrorMessage,
  setDisplayPasswordResetErrorPopUp,
  setDisplayLoader
) => {
  fetch(`${process.env.REACT_APP_BACKEND_URL}/users/password`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user: {
        reset_password_token: token,
        password: password,
      },
    }),
  })
    .then(async (response) => {
      if (response.ok) {
        setDisplayPasswordResetSuccessfullPopUp(true);
      } else {
        setPasswordResetErrorMessage(
          `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
        );
        setDisplayPasswordResetErrorPopUp(true);
      }
      // return response.json();
    })
    .catch((error) => {
      console.error("resetPassword -> ERROR:", error.message);
    })
    .finally(() => {
      setDisplayLoader(false);
    });
};
