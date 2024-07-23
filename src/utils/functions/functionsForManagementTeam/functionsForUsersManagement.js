// Function that list all entries in users table
export const listAllUsers = async (
  token,
  setUsersList,
  setLoadingErrorMessage,
  setDisplayLoadingDataErrorPopUp,
  setDisplayLoader
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/management_team/users`,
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
    console.log(data);
    setUsersList(data);
  } catch (error) {
    console.error("Error getting user informations:", error);
  } finally {
    setDisplayLoader(false);
  }
};

// Function that update user details in backend
export const editUserDetailsByAdmin = async (
  token,
  userId,
  userToBeUpdatedData,
  setDisplayUserDetailsEditForm,
  setUsersList,
  setDisplayUpdateUserDetailsErrorPopUp,
  setUpdateUserDetailsErrorMessage,
  setDisplayLoader
) => {
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/management_team/users/${userId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: userToBeUpdatedData }),
      }
    );

    if (!response.ok) {
      setUpdateUserDetailsErrorMessage(
        `HTTP error! status: ${response.status}. Contactez l'assistance si le problème persiste`
      );
      setDisplayUpdateUserDetailsErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    setDisplayUserDetailsEditForm(false);
    setUsersList(data.users_list); // This will trigger the refresh of the UsersManagement component, and then, update the users list displayed.
  } catch (error) {
    console.error("Error updating user informations:", error);
  } finally {
    setDisplayLoader(false);
  }
};

// Function taht unconform a user account
export const unconfirmUserAccount = async (
  token,
  userToBeUnconfirmed,
  setUsersList,
  setDisplayUnconfirmUserWarningPopUp,
  setDisplayUnconfirmUserErrorPopUp,
  setUnconfirmUserErrorMessage,
  setDisplayLoader
) => {
  // alert("Fonction à réaliser");

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/unconfirm-user`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: userToBeUnconfirmed }),
      }
    );

    if (!response.ok) {
      setUnconfirmUserErrorMessage(
        `HTTP error! status: ${response.status}. Contactez l'assistance si le problème persiste`
      );
      setDisplayUnconfirmUserErrorPopUp(true);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    setUsersList(data.users_list);
  } catch (error) {
    console.error("Error unconfirming user account :", error);
  } finally {
    setDisplayUnconfirmUserWarningPopUp(false);
    setDisplayLoader(false);
  }
};

// Function that delete a user in databse
export const deleteUser = async (
  token,
  userToBeDeleted,
  setUsersList,
  setDisplayDeleteUserWarningPopUp,
  setDeleteResultErrorMessage,
  setDisplayDeleteResultErrorPopUp,
  setDisplayLoader
) => {
  // console.log(userToBeDeleted)
  try {
    const response = await fetch(
      `${
        process.env.REACT_APP_BACKEND_URL
      }/management_team/users/${userToBeDeleted.id.toString()}`,
      {
        method: "DELETE",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: userToBeDeleted }),
      }
    );

    if (!response.ok) {
      setDeleteResultErrorMessage(
        `HTTP error! status: ${response.status}. Contactez l'assistance si le problème persiste`
      );
      setDisplayDeleteResultErrorPopUp(true);
      setDisplayDeleteUserWarningPopUp(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // console.log(response);
    const data = await response.json();

    console.log(data);

    setUsersList(data.users_list); // This will trigger the refresh of the UsersManagement component, and then, update the users list displayed.
  } catch (error) {
    console.error("Error deleting user informations:", error);
  } finally {
    setDisplayLoader(false);
  }
};
