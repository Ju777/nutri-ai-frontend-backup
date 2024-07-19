import Cookies from "js-cookie";

// Function to sign up
export const signUp = async (
  email,
  password,
  setSignUpErrorMessage,
  setDisplaySignUpErrorPopUp,
  setShowLoader,
  setDisplayValidateYourRegistrationPopUp
) => {
  try {
    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user: { email: email, password: password } }),
    });

    const data = await response.json();

    if (!response.ok) {
      data.errors[0] === "Email has already been taken"
        ? setSignUpErrorMessage(
            `Une erreur est survenue : ${response.status} ${response.statusText}. Cette adresse email ne peut être utilisée pour s'inscrire.`
          )
        : setSignUpErrorMessage(
            `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
          );
      setDisplaySignUpErrorPopUp(true);
      setShowLoader(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Process actions consecutively to sign up
    console.log("Account created successfully, but not confirmed yet:", data);
    setShowLoader(false);
    setDisplayValidateYourRegistrationPopUp(true);
  } catch (error) {
    console.error("Error creating account:", error);
  }
};

// Function that send a new confirmation email
export const resendConfirmationEmail = async (
  // token,
  email,
  setDisplayEmailSentPopUp,
  setEmailSentErrorMessage,
  setDisplayEmailSentErrorPopUp,
  setShowLoader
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
      data.error === "User is already confirmed."
        ? setEmailSentErrorMessage(
            `Une erreur est survenue : ${response.status} ${response.statusText}.\nCe compte a déjà été activé.`
          )
        : setEmailSentErrorMessage(
            `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
          );

      setDisplayEmailSentErrorPopUp(true);
      setShowLoader(false);

      throw new Error(`HTTP error! status: ${response.status}`);
    }
    setDisplayEmailSentPopUp(true);
    setShowLoader(false);
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  }
};

// Function to confirm registration
export const confirmAccount = async (
  token,
  setConfirmationResult,
  setDisplayConfirmationResult,
  setConfirmationErrorMessage,
  setShowLoader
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
      setShowLoader(false);
    } else {
      // Gérer les erreurs
      console.error("Erreur lors de la confirmation du compte");
      setConfirmationErrorMessage(
        `Une erreur est survenue : ${response.status} ${response.statusText}.\nContactez notre assistance si le problème persiste.`
      );
      setConfirmationResult("not confirmed");
      setDisplayConfirmationResult(true);
      setShowLoader(false);
    }
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  }
};

// Function to sign in
export const signIn = async (
  email,
  password,
  setIsUserConnected,
  setSignInErrorMessage,
  setDisplaySignInErrorPopUp,
  setShowLoader,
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
      }
    );

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      data.message === "No account or not confirmed."
        ? setSignInErrorMessage(
            `HTTP error! status: ${response.status}\nPas de compte avec cet email ou pas activé.`
          )
        : setSignInErrorMessage(
            `HTTP error! status: ${response.status}\nContactez notre assistance si le problème persiste.`
          );

      setDisplaySignInErrorPopUp(true);
      setShowLoader(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Store the token in a cookie
    const expirationDate = new Date();
    expirationDate.setFullYear(expirationDate.getFullYear() + 1);

    Cookies.set(
      process.env.REACT_APP_COOKIES_TOKEN_SESSION,
      response.headers.get("Authorization"),
      {
        expires: expirationDate,
        sameSite: "None",
        secure: true,
      }
    );

    // Store data
    // const data = await response.json();

    // Process actions consecutively to sign up
    console.log("Logged in successfully:", data);
    setIsUserConnected(true);
    setShowLoader(false);
    navigate("/user-details");
    // Handle successful account creation (e.g., redirect to login page)
  } catch (error) {
    console.error("Error creating account:", error);
    // Handle errors (e.g., display error messages to the user)
  }
};

// Function to sign out
export const signOut = async (
  setDisplayLogoutSuccessfullPopUp,
  setLogoutErrorMessage,
  setDisplayLogoutErrorPopUp,
  setIsUserConnected,
  setUserData,
  navigate
) => {
  try {
    // Retrieve the token from the cookies
    const token = Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION);
    console.log(token);
    // Make a request to the backend to invalidate the session
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users/sign_out`,
      {
        method: "DELETE",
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
      Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION, {
        sameSite: "None",
        secure: true,
      });
      localStorage.removeItem("userData");
      setUserData(null);
      setDisplayLogoutErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Store data
    const data = await response.json();
    console.log("Signed out successfull", data);

    // Remove the session token from cookies and use data from local storage
    Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION, {
      sameSite: "None",
      secure: true,
    });
    localStorage.removeItem("userData");
    setUserData(null);

    // Update the state to reflect the user is signed out
    setIsUserConnected(false);
    setDisplayLogoutSuccessfullPopUp(true);
    navigate("/login");
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

// Function that checks wether a user is connected or not by
// checking the presence of a token
export const isUserConnected = () => {
  return Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION)
    ? true
    : false;
};

// Function that checks wether a user is an admin or not
export const isUserAdmin = (role) => {
  return role === "admin" ? true : false;
};
