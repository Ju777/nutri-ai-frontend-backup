import Cookies from "js-cookie";

// Function to sign up
export const signUp = async (
  email,
  password,
  setSignUpErrorMessage,
  setDisplaySignUpErrorPopUp,
  setDisplayLoader,
  setDisplayValidateYourRegistrationPopUp
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user: { email, password } }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("signUp -> Erreur lors de l'inscription :", data);

      let errorMessage;

      if (Array.isArray(data.message)) {
        errorMessage = data.message.join(" - ");
      } else if (data.message) {
        errorMessage = data.message;
      } else {
        errorMessage = `Erreur ${response.status} : ${response.statusText}`;
      }

      setSignUpErrorMessage(errorMessage);
      setDisplaySignUpErrorPopUp(true);
      throw new Error(errorMessage);
    }

    // Success
    console.log(
      "signUp -> Compte créé avec succès (en attente de confirmation) :",
      data
    );
    setDisplayValidateYourRegistrationPopUp(true);
  } catch (error) {
    if (error instanceof TypeError) {
      console.error("signUp -> Erreur réseau : serveur injoignable", error);
      setSignUpErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
      setDisplaySignUpErrorPopUp(true);
    } else {
      console.error(
        "signUp -> Erreur inattendue lors de l'inscription :",
        error
      );
    }
  } finally {
    setDisplayLoader(false);
  }
};

// Function that send a new confirmation email
export const resendConfirmationEmail = async (
  email,
  setDisplayEmailSentPopUp,
  setEmailSentErrorMessage,
  setDisplayEmailSentErrorPopUp,
  setDisplayLoader
) => {
  console.log("signUp -> Resend confirmation email envoyé à :", email);
  setDisplayLoader(true);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/resend-confirmation`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: { email } }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(
        "signUp -> Erreur lors de l'envoi de l'email de confirmation :",
        data
      );

      let errorMessage;
      if (data.error === "User is already confirmed.") {
        errorMessage = "Ce compte a déjà été activé.";
      } else if (data.message) {
        errorMessage = Array.isArray(data.message)
          ? data.message.join("\n")
          : data.message;
      } else {
        errorMessage = `Erreur ${response.status} : ${response.statusText}`;
      }

      setEmailSentErrorMessage(errorMessage);
      setDisplayEmailSentErrorPopUp(true);
      throw new Error(errorMessage);
    }

    console.log("signUp -> Email de confirmation renvoyé avec succès.");
    setDisplayEmailSentPopUp(true);
  } catch (error) {
    if (error instanceof TypeError) {
      console.error("signUp -> Erreur réseau : serveur injoignable", error);
      setEmailSentErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
      setDisplayEmailSentErrorPopUp(true);
    } else {
      console.error("signUp -> Erreur inattendue :", error);
    }
  } finally {
    setDisplayLoader(false);
  }
};

// Function to confirm registration
export const confirmAccount = async (
  token,
  setConfirmationResult,
  setDisplayConfirmationResult,
  setConfirmationErrorMessage,
  setDisplayLoader
) => {
  setDisplayLoader(true);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/confirmation?confirmation_token=${token}`
    );

    const data = await response.json(); // On parse le JSON une seule fois

    if (response.ok) {
      console.log("confirmAccount -> Compte confirmé avec succès");
      setConfirmationResult("confirmed");
    } else {
      console.error(
        "confirmAccount -> Erreur lors de la confirmation du compte :",
        data
      );

      // Vérifier si le backend a renvoyé un tableau d'erreurs
      const errorMessage = Array.isArray(data.error)
        ? data.error.join(" - ")
        : data.error || `${response.status} ${response.statusText}`;

      setConfirmationErrorMessage(
        `Une erreur est survenue : ${errorMessage}. Contactez notre assistance si le problème persiste.`
      );
      setConfirmationResult("not confirmed");
    }
  } catch (error) {
    console.error(
      "confirmAccount -> Erreur réseau lors de la confirmation du compte",
      error
    );

    setConfirmationErrorMessage(
      "Impossible de contacter le serveur. Vérifiez votre connexion internet et réessayez."
    );
    setConfirmationResult("not confirmed");
  } finally {
    setDisplayConfirmationResult(true); // On affiche le résultat dans tous les cas
    setDisplayLoader(false);
  }
};

// Function to sign in
export const signIn = async (
  email,
  password,
  setIsUserConnected,
  setSignInErrorMessage,
  setDisplaySignInErrorPopUp,
  setDisplayLoader,
  navigate
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/sign_in`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: { email, password } }),
        // credentials: "include", // Permet l'envoi de cookies en cross-origin
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Vérifiez vos identifiants. (Avez-vous bien cliqué sur le lien présent dans l'email de confirmation d'inscription ?)";

      // Gestion d'erreurs spécifiques renvoyées par l'API
      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join("\n")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("signIn -> Connexion réussie :", data);

    // Sauvegarde du token dans un cookie sécurisé
    Cookies.set(
      process.env.REACT_APP_COOKIES_TOKEN_SESSION,
      response.headers.get("Authorization"),
      {
        expires: new Date(data.token_validity), // Expiration après 1h
        secure: window.location.protocol === "https:", // HTTPS uniquement en prod
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // Cross-origin en prod
      }
    );

    setIsUserConnected(true);
    navigate("/user-dashboard");
  } catch (error) {
    console.error("signIn -> Erreur lors de la connexion :", error);

    if (error instanceof TypeError) {
      setSignInErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setSignInErrorMessage(error.message);
    }

    setIsUserConnected(false);
    setDisplaySignInErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

// Function to sign out
export const signOut = async (
  setLogoutErrorMessage,
  setDisplayLogoutErrorPopUp,
  setIsUserConnected,
  setUserData,
  setDisplayLoader,
  navigate
) => {
  try {
    setDisplayLoader(true);

    const token = Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/sign_out`,
      {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur de déconnexion : ${response.status} ${response.statusText}. Contactez notre assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join("\n")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    console.log("signOut -> Déconnexion réussie");
  } catch (error) {
    console.error("signOut -> Erreur lors de la déconnexion :", error);

    if (error instanceof TypeError) {
      setLogoutErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setLogoutErrorMessage(error.message);
    }

    setDisplayLogoutErrorPopUp(true);
  } finally {
    // Nettoyage des données de session
    Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
    localStorage.removeItem("userData");
    setUserData(null);
    setIsUserConnected(false);
    navigate("/login");
    setDisplayLoader(false);
  }
};

// Function that checks wether a user is connected or not
export const isSessionActive = async (setIsUserConnected) => {
  try {
    // Appel au backend pour vérifier l'état de la session
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/session-status`,
      {
        method: "GET",
        headers: {
          Authorization:
            Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION) || "",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Erreur dans la requête.");
    }

    const data = await response.json();

    // Vérification du statut de la session renvoyée par le backend
    const isActive = data.session_status === true;

    console.log(
      "isSessionActive -> Statut de la session :",
      isActive ? "ACTIVE" : "INACTIVE"
    );

    setIsUserConnected(isActive);
    return isActive;
  } catch (error) {
    console.error(
      "isSessionActive -> Erreur lors de la vérification de la session :",
      error
    );

    // En cas d'erreur, on considère que la session est inactive
    setIsUserConnected(false);
    return false;
  }
};

// Function that checks wether a user is an admin or not
export const isUserAdmin = (role) => {
  return role === "admin";
};

// Function that checks wether the session cookie is valid or not
export const checkSessionCookiePresence = () => {
  return Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
};
