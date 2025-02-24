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
    setDisplayLoader(true); // Assure-toi que le loader est actif pendant l'opération

    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user: { email: email, password: password } }),
    });

    const data = await response.json();
    console.log(data.message)

    if (!response.ok) {
      // Si Devise renvoie des erreurs liées à des champs (ex : email déjà pris)
      if (data.message) {
        // Exemple : { "email": ["has already been taken"] }
        setSignUpErrorMessage(data.message.join(" * "));
        setDisplaySignUpErrorPopUp(true);
        throw new Error(data.message);
      }

      // Si une erreur générique survient (par exemple, mauvaise requête)
      setSignUpErrorMessage(
        `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
      );
      setDisplaySignUpErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Inscription réussie mais non confirmée
    console.log("Account created successfully, but not confirmed yet:", data);
    setDisplayValidateYourRegistrationPopUp(true);

  } catch (error) {
    console.error("Error creating account:", error);
  } finally {
    setDisplayLoader(false); // Désactive le loader après l'opération
  }
};

// Function that send a new confirmation email
export const resendConfirmationEmail = async (
  // token,
  email,
  setDisplayEmailSentPopUp,
  setEmailSentErrorMessage,
  setDisplayEmailSentErrorPopUp,
  setDisplayLoader
) => {
  console.log("resendConfirmationmail envoyé sur ", email);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/resend-confirmation`,
      {
        method: "POST",
        headers: {
          // Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: { email: email } }),
      }
    );

    const data = await response.json();

    console.log(response);
    console.log(data);

    if (!response.ok) {
      // data.error === "User is already confirmed."
      //   ? setEmailSentErrorMessage(
      //       `Une erreur est survenue : ${response.status} ${response.statusText}.\nCe compte a déjà été activé.`
      //     )
      //   :
      setEmailSentErrorMessage(
        `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
      );

      setDisplayEmailSentErrorPopUp(true);

      throw new Error(`HTTP error! status: ${response.status}`);
    }
    setDisplayEmailSentPopUp(true);
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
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
  // setShowLoader(true);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/confirmation?confirmation_token=${token}`
    );

    if (response.ok) {
      // Gérer la réponse en cas de succès
      console.log("Compte confirmé avec succès");
      setConfirmationResult("confirmed");
      setDisplayConfirmationResult(true);
    } else {
      // Gérer les erreurs
      console.error("Erreur lors de la confirmation du compte");
      setConfirmationErrorMessage(
        `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
      );
      setConfirmationResult("not confirmed");
      setDisplayConfirmationResult(true);
    }
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  } finally {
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
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/sign_in`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: { email: email, password: password } }),
        // credentials: "include", // Permet l'envoi de cookies en cross-origin
      }
    );

    console.log("RESPONSE SignIn : ", response);

    if (!response.ok) {
      console.log("!response.ok : ", response.status);

      setSignInErrorMessage(
        `HTTP error! status: ${response.status}\nÉchec d'authentification. Contactez notre assistance si le problème persiste.`
      );

      setIsUserConnected(false);
      setDisplaySignInErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("DATA de SignIn : ", data);

    // Handle successful sign in (e.g., redirect to users-details page)
    // console.log("Logged in successfully:", data);
    setIsUserConnected(true);
    Cookies.set(
      process.env.REACT_APP_COOKIES_TOKEN_SESSION,
      response.headers.get("Authorization"),
      {
        expires: new Date(Date.now() + 60 * 60 * 1000), // 1 heure
        secure: window.location.protocol === "https:", // HTTPS uniquement en production
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // Autorise l'envoi cross-origin
      }
    );
    navigate("/user-details");
  } catch (error) {
    console.error("Error in sign in :", error);
    // Handle errors (e.g., display error messages to the user)
  } finally {
    setDisplayLoader(false);
  }
};

// Function to sign out
export const signOut = async (
  // setDisplayLogoutSuccessfullPopUp,
  setLogoutErrorMessage,
  setDisplayLogoutErrorPopUp,
  setIsUserConnected,
  setUserData,
  setDisplayLoader,
  navigate
) => {
  try {
    // Retrieve the token from the cookies
    // const token = Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
    // console.log(token);

    // Make a request to the backend to invalidate the session
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/sign_out`,
      {
        method: "DELETE",
        // credentials: "include",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
        },
      }
    );

    if (!response.ok) {
      setLogoutErrorMessage(
        `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
      );

      setDisplayLogoutErrorPopUp(true);

      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Store data
    const data = await response.json();
    console.log("Signed out successfull", data);

    // setDisplayLogoutSuccessfullPopUp(true);
  } catch (error) {
    console.error("Error signing out:", error);
  } finally {
    // Remove all session datas
    Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
    localStorage.removeItem("userData");
    setUserData(null);
    setIsUserConnected(false);
    navigate("/login");
    setDisplayLoader(false);
  }
};

// Function that checks wether a user is connected or not by
// checking the presence of a token
export const isSessionActive = async (setIsUserConnected) => {
  // return Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION)
  //   ? true
  //   : false;

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/member-data/session-status`,
      {
        method: "GET",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
        },
      }
    );

    console.log("RESPONSE de isSessionActive :", response);

    if (!response.ok) {
      throw new Error("Erreur dans la requête.");
    }

    const data = await response.json();
    console.log("DATA de isSessionActive :", data);

    if (data.session_status) {
      console.log("Status de la connection : ", data.session_status);
      setIsUserConnected(true)
      return true;
    } else {
      console.log("Status de la connection : ", data.session_status);
      setIsUserConnected(false)
      return false;
    }
  } catch (error) {
    // console.error("Erreur d'authentification : ", error);
    return false; // Utilisateur non authentifié
  }
};

// Function that checks wether a user is an admin or not
export const isUserAdmin = (role) => {
  return role === "admin" ? true : false;
};
