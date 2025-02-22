import Cookies from "js-cookie";

// Function that get the current user data from token
export const getUserDataFromToken = async (
  setUserData,
  setGetUserDataFromTokenErrorMessage,
  setDisplayGetUserDataFromTokenErrorPopUp,
  setDisplayLoader
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/member-data`,
      {
        method: "GET",
        // credentials: "include", // 🔥 Permet d'envoyer automatiquement le cookie HTTP-only
        headers: {
          "Content-Type": "application/json",
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
        },
      }
    );

    console.log("RESPONSE de getUserDataFromToken : ", response);

    if (!response.ok) {
      setGetUserDataFromTokenErrorMessage(
        `Erreur : ${response.status} ${response.statusText}.\nImpossible de récupérer vos informations.\nContactez notre assistance si le problème persiste.`
      );
      setDisplayGetUserDataFromTokenErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("DATA de getUserDataFromToken : ", data);
    setUserData(data.user);
  } catch (error) {
    console.error("Error getting user informations:", error);
  } finally {
    setDisplayLoader(false);
  }
};

// Function that edit user details (only nickname so far)
export const editUserDetails = async (
  setDisplayLoader,
  userId,
  userUpdatedNickname,
  setUserData,
  setNicknameEditionErrorMessage,
  setDisplayNicknameEditionErrorPopUp,
  setDisplayNicknameEditionForm
) => {
  setDisplayLoader(true);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userUpdatedNickname),
      }
    );

    // Gestion de l'erreur 409 (pseudo déjà pris)
    if (response.status === 409) {
      setNicknameEditionErrorMessage(
        "Ce pseudo est déjà utilisé. Veuillez en choisir un autre."
      );
      setDisplayNicknameEditionErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Gestion des autres erreurs HTTP
    if (!response.ok) {
      setNicknameEditionErrorMessage(
        `Erreur : ${response.status} ${response.statusText}.\nImpossible de mettre à jour vos informations.\nContactez notre assistance si le problème persiste.`
      );
      setDisplayNicknameEditionErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // // Si tout va bien, récupérer la réponse JSON et rediriger l'utilisateur
    const data = await response.json();
    console.log(data);
    setUserData(data.user);
    setDisplayNicknameEditionForm(false);
  } catch (error) {
    console.error(
      "Erreur lors de la mise à jour des informations de l'utilisateur :",
      error
    );
  } finally {
    setDisplayLoader(false);
  }
};

// Function that add / update an avatar for the current user
export const editUserAvatar = async (
  token,
  user,
  avatar,
  setUserData,
  setDisplayUpdateUserAvatarErrorPopUp,
  setUpdateUserAvatarErrorMessage,
  navigate
) => {
  console.log("On est dans updateAvatarForUser : ", user);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${user.id}/avatars`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          // "Content-Type": "application/json",
        },
        body: avatar,
      }
    );

    console.log(response);
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      setUpdateUserAvatarErrorMessage(`HTTP error! status: ${response.status}`);
      setDisplayUpdateUserAvatarErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    setUserData(data.user);
    navigate("/user-details");
  } catch (error) {
    console.error("Error updating user avatar:", error);
  }
};
