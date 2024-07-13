// Function that get the connected user information from token
export const getUserDataFromToken = async (
  token,
  setUserData,
  setGetUserDataFromTokenErrorMessage,
  setDisplayGetUserDataFromTokenErrorPopUp
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/member-data`,
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      setGetUserDataFromTokenErrorMessage(
        `Erreur : ${response.status} ${response.statusText}.\nImpossible de récupérer vos informations.\nContactez notre assistance si le problème persiste.`
      );
      setDisplayGetUserDataFromTokenErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Données récupérées : ", data);
    setUserData(data.user);
  } catch (error) {
    console.error("Error getting user informations:", error);
  }
};

// Function that get the connected user information from token
export const updateUserDetails = async (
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

    navigate("/dashboard");
  } catch (error) {
    console.error("Error getting user informations:", error);
  }
};
