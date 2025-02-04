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

// Function that edit the connected user information from token
export const editUserDetails = async (
  token,
  userId,
  data,
  setUpdateUserDataErrorMessage,
  setDisplayUpdateUserDataErrorPopUp,
  navigate
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      setUpdateUserDataErrorMessage(
        `Erreur : ${response.status} ${response.statusText}.\nImpossible de récupérer vos informations.\nContactez notre assistance si le problème persiste.`
      );
      setDisplayUpdateUserDataErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log(await response.json());

    navigate("/user-details");
  } catch (error) {
    console.error("Error getting user informations:", error);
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
