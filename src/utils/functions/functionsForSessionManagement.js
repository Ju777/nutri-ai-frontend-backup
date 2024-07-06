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

    if (!response.ok) {
      // console.log(response);
      setSignUpErrorMessage(
        `Une erreur est survenue : ${response.status} ${response.statusText}`
      );
      setDisplaySignUpErrorPopUp(true);
      setShowLoader(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Process actions consecutively to sign up
    const data = await response.json();
    console.log("Account created successfully, but not confirmed yet:", data);
    setShowLoader(false);
    setDisplayValidateYourRegistrationPopUp(true);
  } catch (error) {
    console.error("Error creating account:", error);
  }
};

// Function to confirm registration
export const confirmAccount = async (
  token,
  setConfirmationResult,
  setDisplayConfirmationResult
) => {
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
      setDisplayConfirmationResult(true);
    }
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  }
};

// Function that send a new confirmation email, in case of any issue during that process
export const resendConfirmationEmail = async (email, setShowLoader) => {
  console.log("resendConfirmationmail envoyé sur ", email);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/resend_confirmation`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
      }
    );

    if (response.ok) {
      // Gérer la réponse en cas de succès
      console.log("Email envoyé.");
      setShowLoader(false);
    } else {
      // Gérer les erreurs

      console.error("Erreur lors du renvoi du mail");
      setShowLoader(false);
    }
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  }
  setShowLoader(false);
};

// Function to sign in
export const signIn = async (
  email,
  password,
  setIsUserConnected,
  // setDisplaySignUpForm,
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

    if (!response.ok) {
      setSignInErrorMessage(`HTTP error! status: ${response.status}`);
      setDisplaySignInErrorPopUp(true);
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
    const data = await response.json();

    // Process actions consecutively to sign up
    console.log("Logged in successfully:", data);
    setIsUserConnected(true);
    setShowLoader(false);
    navigate("/user-account");
    // Handle successful account creation (e.g., redirect to login page)
  } catch (error) {
    console.error("Error creating account:", error);
    // Handle errors (e.g., display error messages to the user)
  }
};

// Function to sign out
export const signOut = async (setIsUserConnected, navigate) => {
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
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Store data
    const data = await response.json();
    console.log("Sign out successfull", data);

    // Remove the session token from cookies
    Cookies.remove(process.env.REACT_APP_COOKIES_TOKEN_SESSION, {
      sameSite: "None",
      secure: true,
    });

    // Update the state to reflect the user is signed out
    setIsUserConnected(false);
    navigate("/");

    // Optionally, redirect to the login page or home page
    // window.location.href = "/login"; // Uncomment this line if you want to redirect the user to the login page after signing out
  } catch (error) {
    console.error("Error signing out:", error);
    // Handle errors (e.g., display error messages to the user)
  }
};

// Function that checks wether a user is connected or not by
// checking the presence of a token
export const isUserConnected = () => {
  return Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION)
    ? true
    : false;
};
