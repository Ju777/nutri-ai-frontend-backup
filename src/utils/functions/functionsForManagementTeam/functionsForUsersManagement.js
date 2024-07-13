// Function that list all entries in users table
export const listAllUsers = async (
  token,
  setUsersList,
  setLoadingErrorMessage,
  setDisplayLoadingDataErrorPopUp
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
    setUsersList(data.users_list);
  } catch (error) {
    console.error("Error getting user informations:", error);
  }
};

// Function that update user details in backend
export const updateUserDetailsByAdmin = async (
  token,
  userId,
  userToBeUpdatedData,
  setDisplayUserDetailsEditForm,
  setUsersList,
  setDisplayUpdateUserDetailsErrorPopUp,
  setUpdateUserDetailsErrorMessage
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
  }
};

// Function taht unconform a user account
export const unconfirmUserAccount = async (
  token,
  userToBeUnconfirmed,
  setUsersList,
  setDisplayUnconfirmUserWarningPopUp,
  setDisplayUnconfirmUserErrorPopUp,
  setUnconfirmUserErrorMessage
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
  }

  setDisplayUnconfirmUserWarningPopUp(false);
};

// Function that send a new confirmation email
export const resendConfirmationEmail = async (
  token,
  email,
  setDisplayEmailSentPopUp,
  setEmailSentErrorMessage,
  setDisplayEmailSentErrorPopUp
  // setShowLoader
) => {
  console.log("resendConfirmationmail envoyé sur ", email);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/resend-confirmation`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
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
      // setShowLoader(false);

      throw new Error(`HTTP error! status: ${response.status}`);
    }
    setDisplayEmailSentPopUp(true);
    // setShowLoader(false);
  } catch (error) {
    console.error("Erreur lors de la confirmation du compte", error);
  }
  // setShowLoader(false);
};

// Function that delete a user in databse
export const deleteUser = async (
  token,
  userToBeDeleted,
  setUsersList,
  setDisplayDeleteUserWarningPopUp,
  setDeleteResultErrorMessage,
  setDisplayDeleteResultErrorPopUp
) => {

  // console.log(userToBeDeleted)
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/management_team/users/${userToBeDeleted.id.toString()}`,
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
  }
};
