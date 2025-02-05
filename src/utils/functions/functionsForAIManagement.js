import Cookies from "js-cookie";

// Function that send a question and get an answer from AI
export const getAnswerFromAI = async (
  setPositives,
  setNegatives,
  setIngredients,
  setEquipment,
  setPeopleNumber,
  setReceipeExecution,
  userDish
) => {
  // const token = Cookies.get(process.env.REACT_APP_COOKIES_TOKEN_SESSION);

  try {
    const response = await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/chat/ask`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: token, // Si tu utilises une authentification
        },
        body: JSON.stringify({ userDish }),
      }
    );

    if (!response.ok) {
      //   setGetUserDataFromTokenErrorMessage(
      //     `Erreur : ${response.status} ${response.statusText}.\nImpossible de récupérer vos informations.\nContactez notre assistance si le problème persiste.`
      //   );
      //   setDisplayGetUserDataFromTokenErrorPopUp(true);
      //   throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Données récupérées : ", data);
    // setUserData(data.user);
    setPositives(data.positives);
    setNegatives(data.negatives);
    setIngredients(data.ingredients);
    setEquipment(data.equipment);
    setPeopleNumber(data.people_number);
    setReceipeExecution(data.receipe_execution);
  } catch (error) {
    console.error("Error getting user informations:", error);
  } finally {
    // setDisplayLoader(false);
  }
};
