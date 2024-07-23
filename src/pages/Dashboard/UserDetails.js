import React, { useEffect, useState } from "react";
import { getUserDataFromToken } from "../../utils/functions/functionsForUserAccount";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";

const UserDetails = () => {
  const [userData, setUserData] = useAtom(userDataAtom);
  const [
    getUserDataFromTokenErrorMessage,
    setGetUserDataFromTokenErrorMessage,
  ] = useState(null);

  const [
    displayGetUserDataFromTokenErrorPopUp,
    setDisplayGetUserDataFromTokenErrorPopUp,
  ] = useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Rendu userDetails : ");
    setDisplayLoader(true);
    getUserDataFromToken(
      Cookies.get("TokenSession"),
      setUserData,
      setGetUserDataFromTokenErrorMessage,
      setDisplayGetUserDataFromTokenErrorPopUp,
      setDisplayLoader
    );
  }, [setUserData]);

  return (
    <>
      {displayLoader && <ModalLoader />}

      {userData && (
        <>
          <div className="form-container">
            <div className="title-container">
              <h1>Vos informations</h1>
            </div>
            <div>
              <div>
                {/* Use a local storage in development */}
                {process.env.NODE_ENV === "development" && (
                  <img
                    src={
                      process.env.REACT_APP_BACKEND_URL + userData.avatar_url
                    }
                    alt="avatar"
                  />
                )}

                {/* Use a cloud storage in production */}
                {process.env.NODE_ENV === "production" && (
                  <img src={userData.avatar_url} alt="avatar" />
                )}
              </div>
              <div onClick={() => navigate("/user-details-edition/avatar")}>
                Changer la photo
              </div>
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
              <button onClick={() => navigate("/user-details-edition")}>
                Modifier
              </button>
            </div>
          </div>
        </>
      )}

      {displayGetUserDataFromTokenErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={getUserDataFromTokenErrorMessage}
          setDisplayPopUp={setDisplayGetUserDataFromTokenErrorPopUp}
        />
      )}
    </>
  );
};

export default UserDetails;
