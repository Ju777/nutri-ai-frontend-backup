import React, { useEffect, useState } from "react";
import { listAllUsers } from "../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Cookies from "js-cookie";
import UserDetails from "./components/UserDetails";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { nanoid } from "nanoid";
import { useAtom } from "jotai";
import { usersListAtom } from "../../../atoms/UsersManagementAtom";
import ModalLoader from "../../../shared/Loader/ModalLoader";

const UsersManagement = () => {
  const [usersList, setUsersList] = useAtom(usersListAtom);
  const [displayLoadingDataErrorPopUp, setDisplayLoadingDataErrorPopUp] =
    useState(false);
  const [loadingErrorMessage, setLoadingErrorMessage] = useState(null);

  const [displayLoader, setDisplayLoader] = useState(false);

  useEffect(() => {
    setDisplayLoader(true);

    listAllUsers(
      Cookies.get("TokenSession"),
      setUsersList,
      setLoadingErrorMessage,
      setDisplayLoadingDataErrorPopUp,
      setDisplayLoader
    );
  }, [setUsersList]);

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <>
          {" "}
          <div className="page-title-container">
            <h1>Gestion des utilisateurs</h1>
          </div>
          <div className="user-details-container">
            <div>N°</div>
            <div>État</div>
            <div>Email</div>
            <div>Prénom</div>
            <div>Nom</div>
            <div>Rôle</div>
            <div>Inscription </div>
            <div></div>
          </div>
          <ul>
            {usersList &&
              usersList.map((user) => (
                <>
                  <UserDetails
                    user={user}
                    key={nanoid()}
                    // setDisplayLoader={setDisplayLoader}
                  />
                </>
              ))}
          </ul>
        </>
      )}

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
