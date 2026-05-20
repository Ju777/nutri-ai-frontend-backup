import Cookies from "js-cookie";

// Function that list all entries in users table
export const getUsersFullList = async (
  usersListSortingType,
  usersListSortingDirection,
  setUsersList,
  setLoadingErrorMessage,
  setDisplayLoadingDataErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const url = new URL(
      `${process.env.REACT_APP_BACKEND_URL}/users_management`
    );
    url.searchParams.append("sort_by", usersListSortingType);
    url.searchParams.append("sort_direction", usersListSortingDirection);

    const response = await fetch(url, {
      headers: {
        Authorization: Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION),
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("Liste des utilisateurs récupérée :", data);
    setUsersList(data);
  } catch (error) {
    console.error("Erreur lors de la récupération des utilisateurs :", error);

    if (error instanceof TypeError) {
      setLoadingErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setLoadingErrorMessage(error.message);
    }

    setDisplayLoadingDataErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

// Function that update user details in backend
export const updateUserDetailsByAdmin = async (
  userId,
  userToBeUpdatedData,
  setUsersList,
  // usersListSortingType,
  // usersListSortingDirection,
  setDisplayUpdateUserDetailsErrorPopUp,
  setUpdateUserDetailsErrorMessage,
  setDisplayUpdateUserDetailsSuccessPopUp,
  setDisplayLoader,
  setIsResearchOn
) => {
  const url = new URL(
    `${process.env.REACT_APP_BACKEND_URL}/users_management/${userId}`
  );

  try {
    setDisplayLoader(true);

    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        Authorization: Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: userToBeUpdatedData,
        // sort_by: usersListSortingType,
        // sort_direction: usersListSortingDirection,
      }),
    });

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    setUsersList(data.users_list); // Met à jour la liste des utilisateurs
    setDisplayUpdateUserDetailsSuccessPopUp(true);
  } catch (error) {
    console.error(
      "updateUserDetailsByAdmin -> Erreur lors de la mise à jour des informations utilisateur :",
      error
    );

    if (error instanceof TypeError) {
      setUpdateUserDetailsErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setUpdateUserDetailsErrorMessage(error.message);
    }

    setDisplayUpdateUserDetailsErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
    setIsResearchOn(false);
  }
};

// Function that unconfirm a user account
export const unconfirmUserAccount = async (
  userToBeUnconfirmed,
  setUsersList,
  usersListSortingType,
  usersListSortingDirection,
  setDisplayUnconfirmUserWarningPopUp,
  setDisplayUnconfirmUserErrorPopUp,
  setUnconfirmUserErrorMessage,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/unconfirm-user`,
      {
        method: "POST",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: userToBeUnconfirmed,
          sort_by: usersListSortingType,
          sort_direction: usersListSortingDirection,
        }),
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("unconfirmUserAccount -> Réponse reçue :", data);
    setUsersList(data.users_list);
  } catch (error) {
    console.error(
      "unconfirmUserAccount -> Erreur lors de l'annulation de la confirmation de l'utilisateur :",
      error
    );

    if (error instanceof TypeError) {
      setUnconfirmUserErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setUnconfirmUserErrorMessage(error.message);
    }

    setDisplayUnconfirmUserErrorPopUp(true);
  } finally {
    setDisplayUnconfirmUserWarningPopUp(false);
    setDisplayLoader(false);
  }
};

// Function that delete a user in databse
export const deleteUser = async (
  userToBeDeleted,
  setUsersList,
  usersListSortingType,
  usersListSortingDirection,
  setDisplayDeleteUserWarningPopUp,
  setDeleteResultErrorMessage,
  setDisplayDeleteResultErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/users_management/${userToBeDeleted.id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: userToBeDeleted,
          sort_by: usersListSortingType,
          sort_direction: usersListSortingDirection,
        }),
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("Utilisateur supprimé avec succès :", data);
    setUsersList(data.users_list); // Met à jour la liste des utilisateurs après suppression.
  } catch (error) {
    console.error("Erreur lors de la suppression de l'utilisateur :", error);

    if (error instanceof TypeError) {
      setDeleteResultErrorMessage(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setDeleteResultErrorMessage(error.message);
    }

    setDisplayDeleteResultErrorPopUp(true);
  } finally {
    setDisplayDeleteUserWarningPopUp(false);
    setDisplayLoader(false);
  }
};

// Function that research users from a string (email or nickname)
export const researchInUsersTable = async (
  researchedString,
  setUsersList,
  usersListSortingType,
  usersListSortingDirection,
  setLoadingErrorMessage,
  setDisplayLoadingDataErrorPopUp,
  setDisplayLoader
) => {
  try {
    setDisplayLoader(true);

    const url = new URL(
      `${process.env.REACT_APP_BACKEND_URL}/research-in-users-table?research=${researchedString}&sort_by=${usersListSortingType}&sort_direction=${usersListSortingDirection}`
    );

    console.log(url)

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION),
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({
      //   research: researchedString,
      //   sort_by: usersListSortingType,
      //   sort_direction: usersListSortingDirection,
      // }),
    });

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.message) {
          errorMessage = Array.isArray(data.message)
            ? data.message.join(" - ")
            : data.message;
        }
      } catch {
        // La réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    setUsersList(data.users_list || []);
  } catch (error) {
    console.error(
      "Erreur lors de la recherche dans la table des utilisateurs :",
      error
    );

    let userErrorMessage;

    if (error instanceof TypeError) {
      console.error(
        "Le serveur est injoignable. Vérifiez votre connexion Internet."
      );
      userErrorMessage =
        "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.";
    } else {
      userErrorMessage = error.message; // Utilise le message d'erreur récupéré
    }

    setLoadingErrorMessage(userErrorMessage);
    setDisplayLoadingDataErrorPopUp(true);
    setUsersList([]); // Assure que la liste soit vide en cas d'erreur
  } finally {
    setDisplayLoader(false);
  }
};
