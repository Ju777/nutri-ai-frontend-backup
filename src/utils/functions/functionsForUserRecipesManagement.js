import Cookies from "js-cookie";

// Function that list all entries in users table
export const getRecipesListForCurrentUser = async (
  recipesListSortingType,
  recipesListSortingDirection,
  userId,
  setRecipesList,
  setDisplayLoader,
  setGetRecipeListError,
  setDisplayGetRecipeListErrorPopUp
) => {
  try {
    setDisplayLoader(true);

    const url = new URL(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}/recipes`
    );

    url.searchParams.append("sort_by", recipesListSortingType);
    url.searchParams.append("sort_direction", recipesListSortingDirection);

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
        if (data.error || data.message) {
          errorMessage = data.error || data.message;
        }
      } catch {
        // Réponse invalide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("Liste des recettes de l'utilisateur :", data);

    if (Array.isArray(data)) {
      setRecipesList(data);
    } else {
      throw new Error("Les données reçues ne sont pas valides.");
    }
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des recettes de l'utilisateur :",
      error
    );

    if (error instanceof TypeError) {
      setGetRecipeListError(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setGetRecipeListError(error.message);
    }

    setDisplayGetRecipeListErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

// Functions that create a recipe in backend
export const askForRecipe = async (
  userId,
  userDish,
  setAskForRecipeError,
  setDisplayAskForRecipeError,
  setDisplayLoader,
  setRecipesList
) => {
  setDisplayLoader(true);
  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/members/${userId}/recipes/ask_recipe_to_ia`,
      {
        method: "POST",
        headers: {
          Authorization: Cookies.get(
            process.env.REACT_APP_COOKIES_TOKEN_SESSION
          ),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipe: {
            title: userDish,
          },
        }),
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.error) {
          errorMessage = Array.isArray(data.error)
            ? data.error.join(" - ")
            : data.error;
        }
      } catch {
        // Si la réponse n'est pas un JSON valide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    if (data.recipes) {
      setRecipesList(data.recipes);
    }
  } catch (error) {
    console.error("Erreur lors de la création de la recette :", error);

    // Gestion des erreurs spécifiques ou génériques
    if (
      error.message.includes("Le titre de la recette ne peut pas être vide")
    ) {
      setAskForRecipeError("Le titre de la recette ne peut pas être vide.");
    } else if (error.message.includes("Échec de la génération de la recette")) {
      setAskForRecipeError(
        "Échec de la génération de la recette via l'IA. Veuillez réessayer plus tard."
      );
    } else if (
      error.message.includes("Aucune recette trouvée à l'adresse fournie")
    ) {
      setAskForRecipeError(
        "Aucune recette trouvée à l'adresse fournie. Vérifiez l'URL et réessayez."
      );
    } else if (
      error.message.includes("Aucune recette trouvée, vérifiez votre saisie")
    ) {
      setAskForRecipeError("Aucune recette trouvée, vérifiez votre saisie.");
    } else {
      setAskForRecipeError(
        "Une erreur inattendue s'est produite. Veuillez réessayer."
      );
    }

    setDisplayAskForRecipeError(true); // Affichage de l'erreur
  } finally {
    // Retirer le loader seulement après avoir géré l'erreur
    setDisplayLoader(false);
  }
};

// Functions that delete a recipe in backend
export const deleteRecipe = async (
  userId,
  recipeId,
  setRecipesList,
  setDisplayLoader,
  setDeleteRecipeError,
  setDisplayDeleteRecipeErrorPopUp
) => {
  console.log("deleteRecipe -> ", recipeId);
  try {
    setDisplayLoader(true);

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
      }
    );

    if (!response.ok) {
      let errorMessage = `Erreur HTTP : ${response.status}. Contactez l'assistance si le problème persiste.`;

      try {
        const data = await response.json();
        if (data.error) {
          errorMessage = data.error;
        }
      } catch {
        // Réponse invalide, on garde le message générique
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("deleteRecipe -> Recette supprimée avec succès :", data);

    if (data.recipes) {
      setRecipesList(data.recipes);
    } else {
      throw new Error(
        "La liste des recettes n'a pas été renvoyée par le serveur."
      );
    }
  } catch (error) {
    console.error("Erreur lors de la suppression de la recette :", error);

    if (error instanceof TypeError) {
      setDeleteRecipeError(
        "Le serveur est injoignable. Vérifiez votre connexion Internet et réessayez."
      );
    } else {
      setDeleteRecipeError(error.message);
    }

    setDisplayDeleteRecipeErrorPopUp(true);
  } finally {
    setDisplayLoader(false);
  }
};

// Function that research recipes from a string (title)
export const researchInUsersRecipes = async (
  researchedString,
  // setUsersList,
  recipesListSortingType,
  recipesListSortingDirection,
  // setLoadingErrorMessage,
  // setDisplayLoadingDataErrorPopUp,
  // setDisplayLoader,
  setResearchedRecipe
) => {
  alert(researchedString);
  try {
    // setDisplayLoader(true);
    const url = new URL(
      `${process.env.REACT_APP_BACKEND_URL}/search-user-recipes`
    );
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        research: researchedString,
        sort_by: recipesListSortingType,
        sort_direction: recipesListSortingDirection,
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
        // La réponse n'est pas un JSON valide, on garde le message générique
      }
      throw new Error(errorMessage);
    }
    const data = await response.json();
    // setUsersList(data.users_list || []);
    console.log("researRecipes DATA ->\n", data);
  } catch (error) {
    console.error("Erreur lors de la recherche :", error);
    // let userErrorMessage;
    // if (error instanceof TypeError) {
    //   console.error(
    //     "Le serveur est injoignable. Vérifiez votre connexion Internet."
    //   );
    //   userErrorMessage =
    //     "Le serveur est injoignable. Vérifiez votre connexion Internet.";
    // } else {
    //   userErrorMessage = error.message; // Utilise le message d'erreur récupéré
    // }
    // setLoadingErrorMessage(userErrorMessage);
    // setDisplayLoadingDataErrorPopUp(true);
    // setUsersList([]); // Assure que la liste soit vide en cas d'erreur
  } finally {
    // setDisplayLoader(false);
  }
};
