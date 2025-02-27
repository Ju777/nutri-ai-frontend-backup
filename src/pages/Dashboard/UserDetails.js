import React, { useEffect, useState } from "react";
import { getUserDataFromToken } from "../../utils/functions/functionsForUserAccount";
import { userDataAtom } from "../../atoms/SessionAtom";
import { useAtom } from "jotai";
import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";
import { useNavigate } from "react-router-dom";

import UserNicknameEditForm from "./components/UserNicknameEditForm";

const UserDetails = () => {
  const navigate = useNavigate();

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
  const [displayNicknameEditionForm, setDisplayNicknameEditionForm] =
    useState(false);

  const [displayUpdatePasswordPopUp, setDisplayUpdatePasswordPopUp] =
    useState(false);

  useEffect(() => {
    setDisplayLoader(true);
    getUserDataFromToken(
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
        <div className="form-container">
          <div className="title-container">
            <h1>Vos informations</h1>
          </div>
          <div>
            <div>Email</div>
            <div>{userData.email}</div>
          </div>

          {/* Code for a possible avatar update option
          <div>
            <div>
              {process.env.NODE_ENV === "development" && (
                <img
                  src={process.env.REACT_APP_BACKEND_URL + userData.avatar_url}
                  alt="avatar"
                />
              )}

              {process.env.NODE_ENV === "production" && (
                <img src={userData.avatar_url} alt="avatar" />
              )}
            </div>
            <div>
              <button onClick={() => navigate("/user-details-edition/avatar")}>
                Changer la photo
              </button>
            </div>
          </div> */}
          
          <div>
            <div>
              <label htmlFor="nickname">Pseudo</label>
            </div>

            {displayNicknameEditionForm ? (
              <div className="form-container">
                <UserNicknameEditForm
                  setDisplayLoader={setDisplayLoader}
                  setDisplayNicknameEditionForm={setDisplayNicknameEditionForm}
                />
              </div>
            ) : (
              <div>
                <div>{userData.nickname}</div>
                <div>
                  <button onClick={() => setDisplayNicknameEditionForm(true)}>
                    Modifier
                  </button>
                </div>
              </div>
            )}
          </div>
          <div>
            <button onClick={() => setDisplayUpdatePasswordPopUp(true)}>
              Changer le mot de passe
            </button>
          </div>
          {/* <div>
              <div>
                <label>Nom</label>
              </div>
              <div>{userData.lastname}</div>
            </div> */}
          {/* 
          <div>
            <button onClick={() => navigate("/user-details-edition")}>
              Modifier
            </button>
          </div> */}
        </div>
      )}

      {displayGetUserDataFromTokenErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={getUserDataFromTokenErrorMessage}
          setDisplayPopUp={setDisplayGetUserDataFromTokenErrorPopUp}
        />
      )}

      {displayUpdatePasswordPopUp && (
        <PopUpInfo
          popUpTitle="Instructions"
          popUpText="Pour changer votre mot de passe déconnectez-vous et cliquez sur 'Réinitialiser le mot de passe ?'."
          setDisplayPopUp={setDisplayUpdatePasswordPopUp}
        />
      )}
    </>
  );
};

export default UserDetails;
