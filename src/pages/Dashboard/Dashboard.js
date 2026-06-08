import React, { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { userDataAtom } from "../../atoms/SessionAtom";

import { getUserDataFromToken } from "../../utils/functions/functionsForUserDashboardManagement";

import PopUpInfo from "../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../shared/Loader/ModalLoader";
import Button from "../../shared/UI/Button/Button";
import PageContainer from "../../shared/UI/PageContainer/PageContainer";

import UserNicknameEditForm from "./components/UserNicknameEditForm";

const Dashboard = () => {
  const [userData, setUserData] = useAtom(userDataAtom);

  const [errorMessage, setErrorMessage] = useState(null);
  const [showErrorPopUp, setShowErrorPopUp] = useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);
  const [editNickname, setEditNickname] = useState(false);

  const [showPasswordInfo, setShowPasswordInfo] = useState(false);

  useEffect(() => {
    setDisplayLoader(true);

    getUserDataFromToken(
      setUserData,
      setErrorMessage,
      setShowErrorPopUp,
      setDisplayLoader,
    );
  }, [setUserData]);

  return (
    <>
      {displayLoader && <ModalLoader />}

      {userData && (
        <PageContainer title="Votre profil">
          {/* EMAIL */}
          <div className="space-y-1">
            <div className="text-sm text-gray-500">Email</div>
            <div className="font-medium">{userData?.email}</div>
          </div>

          {/* NICKNAME */}
          <div className="space-y-2">
            <div className="text-sm text-gray-500">Pseudo</div>

            {editNickname ? (
              <UserNicknameEditForm
                setDisplayLoader={setDisplayLoader}
                setDisplayNicknameEditionForm={setEditNickname}
              />
            ) : (
              <div className="flex items-center justify-between">
                <div className="font-medium">{userData?.nickname}</div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditNickname(true)}
                >
                  Modifier
                </Button>
              </div>
            )}
          </div>

          {/* PASSWORD */}
          <div className="pt-4">
            <Button
              variant="secondary"
              onClick={() => setShowPasswordInfo(true)}
            >
              Changer le mot de passe
            </Button>
          </div>
        </PageContainer>
      )}

      {/* ERROR POPUP */}
      {showErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur"
          popUpText={errorMessage}
          setDisplayPopUp={setShowErrorPopUp}
        />
      )}

      {/* PASSWORD INFO POPUP */}
      {showPasswordInfo && (
        <PopUpInfo
          popUpTitle="Instructions"
          popUpText="Déconnectez-vous puis utilisez l'option de réinitialisation du mot de passe."
          setDisplayPopUp={setShowPasswordInfo}
        />
      )}
    </>
  );
};

export default Dashboard;
