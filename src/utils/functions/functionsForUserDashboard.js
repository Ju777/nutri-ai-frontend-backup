import Cookies from "js-cookie";

// Function that get the current user data from token
export const getUserDataFromToken = async (
  setUserData,
  setGetUserDataFromTokenErrorMessage,
  setDisplayGetUserDataFromTokenErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true); // On active le loader avant l'appel

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/member-data`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
        },
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Impossible de récupérer vos informations. Contactez notre assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("getUserDataFromToken DATA -> ", data);
    setUserData(data.data);
  } catch (error) {
    console.error(
      "getUserDataFromToken -> Erreur lors de la récupération des informations utilisateur :",
      error
    );

    if (error instanceof TypeError) {
      setGetUserDataFromTokenErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setGetUserDataFromTokenErrorMessage(error.message);
    }

    setDisplayGetUserDataFromTokenErrorPopUp(true);
  } finally {
    setDisplayLoader(false); // On désactive le loader après l'opération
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

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status} ${response.statusText}. Impossible de mettre à jour vos informations.\nContactez notre assistance si le problème persiste.`;

      // Si une erreur spécifique est renvoyée (ex : pseudo déjà pris)
      if (response.status === 409) {
        errorMessage =
          "Ce pseudo est déjà utilisé. Veuillez en choisir un autre.";
      } else {
        try {
          const data = await response.json();
          if (data.message) {
            errorMessage = Array.isArray(data.message)
              ? data.message.join("\n")
              : data.message;
          }
        } catch (error) {
          // Si la réponse n'est pas un JSON valide, on garde le message générique
        }
      }

      throw new Error(errorMessage);
    }

    // Si tout va bien, récupérer la réponse JSON et mettre à jour les données utilisateur
    const data = await response.json();
    setUserData(data.data);
    setDisplayNicknameEditionForm(false);
  } catch (error) {
    console.error(
      "Erreur lors de la mise à jour des informations de l'utilisateur :",
      error
    );

    if (error instanceof TypeError) {
      setNicknameEditionErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setNicknameEditionErrorMessage(error.message);
    }

    setDisplayNicknameEditionErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

// Function that add / update an avatar for the current user
export const editUserAvatar = async (
  setDisplayLoader,
  user,
  avatar,
  setUserData,
  setDisplayUpdateUserAvatarErrorPopUp,
  setUpdateUserAvatarErrorMessage,
  navigate
) => {
  setDisplayLoader(true);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${user.id}/avatars`,
      {
        method: "POST",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
        },
        body: avatar,
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}.`;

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
    console.log("editUserAvatar -> Réponse avatar mise à jour : ", data);

    setUserData(data.user);
    navigate("/user-dashboard");
  } catch (error) {
    console.error(
      "editUserAvatar -> Erreur lors de la mise à jour de l'avatar :",
      error
    );

    if (error instanceof TypeError) {
      setUpdateUserAvatarErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setUpdateUserAvatarErrorMessage(error.message);
    }

    setDisplayUpdateUserAvatarErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};
