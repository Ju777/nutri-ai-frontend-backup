import Cookies from "js-cookie";

// Function that list all entries in users table
export const getAllRecipesForCurrentUser = async (userId, setRecipesList) => {
  try {
    // setDisplayLoader(true);

    const url = new URL(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}/recipes`
    );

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
    console.log("Liste des recettes de l'utilisateur :", data);
    setRecipesList(data);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des recette de l'utilisateur :",
      error
    );

    // if (error instanceof TypeError) {
    //   setLoadingErrorMessage(
    //     "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
    //   );
    // } else {
    //   setLoadingErrorMessage(error.message);
    // }

    // setDisplayLoadingDataErrorPopUp(true);
  } finally {
    // setDisplayLoader(false);
  }
};

// Functions that delete a recipe in backend
export const deleteRecipe = async (userId, recipeId, setRecipesList) => {
  console.log("deleteRecipe -> ", recipeId);
  try {
    // setDisplayLoader(true);

    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}/recipes/${recipeId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipe: recipeId,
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
    console.log("deleteRecipe -> Recette supprimée avec succès :", data);
    setRecipesList(data.recipes); // Met à jour la liste des reettes après suppression.
  } catch (error) {
    console.error("Erreur lors de la suppression de la recette :", error);

    // if (error instanceof TypeError) {
    //   setDeleteResultErrorMessage(
    //     "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
    //   );
    // } else {
    //   setDeleteResultErrorMessage(error.message);
    // }

    // setDisplayDeleteResultErrorPopUp(true);
  } finally {
    // setDisplayDeleteUserWarningPopUp(false);
    // setDisplayLoader(false);
  }
};
