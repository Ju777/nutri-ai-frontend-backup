export const sendResetInstructions = (
  email,
  setDisplayResetInstructionsSentPopUp,
  setRequestResetPasswordErrorMessage,
  setDisplayRequestResetPasswordErrorPopUp,
  setShowLoader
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
        // alert(
        //   `Si ${email} fait partie de nos utilisateurs, un lien de réinitialisation du mot de passe lui a été envoyé par mail.`
        // );
        setDisplayResetInstructionsSentPopUp(true);
        setShowLoader(false);
      } else {
        // alert(
        //   `Opération non réalisée : écrivez à ${process.env.REACT_APP_ADMIN_EMAIL} si le problème persiste.`
        // );
        setRequestResetPasswordErrorMessage(
          `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
        );
        setDisplayRequestResetPasswordErrorPopUp(true);
        setShowLoader(false);
      }

      // return response.json();
    })
    .catch((error) => {
      console.error("sendResetInstructions -> ERROR:", error.message);
    });
};

export const resetPassword = (
  token,
  password,
  setDisplayPasswordResetSuccessfullPopUp,
  setPasswordResetErrorMessage,
  setDisplayPasswordResetErrorPopUp,
  setShowLoader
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
        // alert("Le mot de passe vient d'être changé :) . Reconnectez-vous.");
        setDisplayPasswordResetSuccessfullPopUp(true);
        setShowLoader(false);
        // navigate("/login");
      } else {
        // const errorData = await response.json();
        // alert(
        //   `Opération non réalisée : ${
        //     // errorData.error ||
        //     "écrivez à " +
        //     process.env.REACT_APP_ADMIN_EMAIL +
        //     " si le problème persiste."
        //   }`
        // );
        setPasswordResetErrorMessage(
          `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
        );
        setDisplayPasswordResetErrorPopUp(true);
        setShowLoader(false);
      }
      // return response.json();
    })
    .catch((error) => {
      console.error("resetPassword -> ERROR:", error.message);
    });
};
