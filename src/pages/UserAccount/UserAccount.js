import React, { useEffect, useState } from "react";
import { getUserDataFromToken } from "../../utils/functions/functionsForUserAccount";
import Cookies from "js-cookie";
import Loader from "../../shared/Loader/Loader";
import PopUps from "../../shared/PopUps/PopUps";
import { useNavigate } from "react-router-dom";
import { userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";

const UserAccount = () => {
  const [userData, setUserData] = useAtom(userDataAtom);
  const [
    getUserDataFromTokenErrorMessage,
    setGetUserDataFromTokenErrorMessage,
  ] = useState(null);

  const [
    displayGetUserDataFromTokenErrorPopUp,
    setDisplayGetUserDataFromTokenErrorPopUp,
  ] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    getUserDataFromToken(
      Cookies.get("TokenSession"),
      setUserData,
      setGetUserDataFromTokenErrorMessage,
      setDisplayGetUserDataFromTokenErrorPopUp
    );
  }, [setUserData]);

  return (
    <>
      {userData ? (
        <>
          <div className="form-container">
            <div className="title-container">
              <h1>Vos informations</h1>
            </div>
            <div>
              <div>
                <label>Prénom</label>
              </div>
              <div>{userData.firstname}</div>
            </div>

            <div>
              <div>
                <label>Nom</label>
              </div>
              <div>{userData.lastname}</div>
            </div>

            <div>
              <div>
                <label>Email</label>
              </div>
              <div>{userData.email}</div>
            </div>

            <div>
              <button onClick={() => navigate("/user-account-edition")}>
                Modifier
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <Loader />
        </>
      )}

      {displayGetUserDataFromTokenErrorPopUp && (
        <PopUps
          popUpTitle="Erreur de récupération des données"
          popUpText={getUserDataFromTokenErrorMessage}
          setDisplayPopUp={setDisplayGetUserDataFromTokenErrorPopUp}
        />
      )}
    </>
  );
};

export default UserAccount;
