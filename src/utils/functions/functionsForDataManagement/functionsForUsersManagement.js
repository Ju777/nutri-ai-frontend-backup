// Function that list all entries in users table
export const listAllUsers = async (
  token,
  setUsersList,
  setLoadingErrorMessage,
  setDisplayLoadingDataErrorPopUp
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members`,
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      setLoadingErrorMessage(
        `HTTP error! status: ${response.status}. Contactez l'assistance si le problème persiste`
      );
      setDisplayLoadingDataErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    setUsersList(data.users_list);
    
  } catch (error) {
    console.error("Error getting user informations:", error);
  }
};
