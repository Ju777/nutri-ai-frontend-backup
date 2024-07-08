import React, { useEffect, useState } from "react";
import { listAllUsers } from "../../../utils/functions/functionsForDataManagement/functionsForUsersManagement";
import Cookies from "js-cookie";
import UserDetails from "./components/UserDetails";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";

const UsersManagement = () => {
  const [usersList, setUsersList] = useState([]);
  const [displayLoadingDataErrorPopUp, setDisplayLoadingDataErrorPopUp] =
    useState(false);
  const [loadingErrorMessage, setLoadingErrorMessage] = useState(null);

  useEffect(() => {
    listAllUsers(
      Cookies.get("TokenSession"),
      setUsersList,
      setLoadingErrorMessage,
      setDisplayLoadingDataErrorPopUp
    );
  }, []);

  return (
    <>
      <div className="page-title-container">
        <h1>Gestion des utilisateurs</h1>
      </div>

      <ul>
        {usersList.map((user) => (
          <>
            <UserDetails user={user} />
          </>
        ))}
      </ul>

      {displayLoadingDataErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de chargement."
          popUpText={loadingErrorMessage}
          setDisplayPopUp={setDisplayLoadingDataErrorPopUp}
        />
      )}
    </>
  );
};

export default UsersManagement;
