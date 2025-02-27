export const sendResetInstructions = async (
  email,
  setDisplayResetInstructionsSentPopUp,
  setRequestResetPasswordErrorMessage,
  setDisplayRequestResetPasswordErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: { email } }),
      }
    );

    if (!response.ok) {
      let errorMessage = `Une erreur est survenue. Veuillez réessayer.\nContactez notre assistance si le problème persiste.`;

      // Vérifie si l'API renvoie un message d'erreur détaillé
      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse ne contient pas de JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    // Succès : afficher la pop-up de confirmation
    setDisplayResetInstructionsSentPopUp(true);
  } catch (error) {
    console.error("sendResetInstructions -> Erreur lors de l'envoi des instructions :", error);

    if (error instanceof TypeError) {
      setRequestResetPasswordErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setRequestResetPasswordErrorMessage(error.message);
    }

    setDisplayRequestResetPasswordErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

export const resetPassword = async (
  token,
  password,
  setDisplayPasswordResetSuccessfullPopUp,
  setPasswordResetErrorMessage,
  setDisplayPasswordResetErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/users/password`, {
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
    });

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez notre assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    setDisplayPasswordResetSuccessfullPopUp(true);
  } catch (error) {
    console.error("resetPassword -> Erreur lors de la réinitialisation du mot de passe :", error);

    if (error instanceof TypeError) {
      setPasswordResetErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setPasswordResetErrorMessage(error.message);
    }

    setDisplayPasswordResetErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

