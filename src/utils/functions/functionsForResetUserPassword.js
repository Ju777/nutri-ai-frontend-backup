export const sendResetInstructions = (email, navigate) => {
  fetch(`${process.env.REACT_APP_BACKEND_URL}/users/password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ user: { email: email } }),
  })
    .then((response) => {
      if (response.ok) {
        alert(
          `Si ${email} fait partie de nos utilisateurs, un lien de réinitialisation du mot de passe lui a été envoyé par mail.`
        );
      } else {
        alert(
          `Opération non réalisée : écrivez à ${process.env.REACT_APP_ACT_MAIL_CONTACT} si le problème persiste.`
        );
      }
      // return response.json();
    })
    .catch((error) => {
      console.error("sendResetInstructions -> ERROR:", error.message);
      alert(
        `Une erreur est survenue : écrivez à ${process.env.REACT_APP_ACT_MAIL_CONTACT} si le problème persiste.`
      );
    });

  navigate("/sign-in");
};

export const resetPassword = (token, password, passwordConfirmation) => {
  fetch(`${process.env.REACT_APP_BACKEND_URL}/users/password`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user: {
        reset_password_token: token,
        password: password,
        password_confirmation: passwordConfirmation,
      },
    }),
  })
    .then((response) => {
      if (response.ok) {
        alert("Le mot de passe vient d'être changé :) . Reconnectez-vous.");
      } else {
        alert(
          `Opération non réalisée : écrivez à ${process.env.REACT_APP_ACT_MAIL_CONTACT} assistance si le problème persiste.`
        );
      }
      return response.json(); // Assuming the response contains some JSON
    })
    .catch((error) => {
      console.error("resetPassword -> ERROR:", error.message);
      alert(
        `Une erreur est survenue : écrivez à ${process.env.REACT_APP_ACT_MAIL_CONTACT} si le problème persiste.`
      );
    });
};
