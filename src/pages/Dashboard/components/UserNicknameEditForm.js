import React, { useState } from "react";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import { editUserDetails } from "../../../utils/functions/functionsForUserDashboard";
import { useAtom } from "jotai";
import { userDataAtom } from "../../../atoms/SessionAtom";
import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import PropTypes from "prop-types";

const UserNicknameEditForm = ({
  setDisplayLoader,
  setDisplayNicknameEditionForm,
}) => {
  const [userData, setUserData] = useAtom(userDataAtom);
  const [nicknameEditionErrorMessage, setNicknameEditionErrorMessage] =
    useState(null);
  const [
    displayNicknameEditionErrorPopUp,
    setDisplayNicknameEditionErrorPopUp,
  ] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();

    const nickname =
      e.target.nickname.value.trim() === ""
        ? userData.user?.nickname
        : cleanInput(e.target.nickname.value);

    const userUpdatedNickname = {
      user: {
        nickname: nickname,
      },
    };

    editUserDetails(
      setDisplayLoader,
      userData.user.id,
      userUpdatedNickname,
      setUserData,
      setNicknameEditionErrorMessage,
      setDisplayNicknameEditionErrorPopUp,
      setDisplayNicknameEditionForm
    );
  };

  return (
    <>
      <form onSubmit={handleUpdate}>
        <div>
          <input
            type="text"
            id="nickname"
            name="nickname"
            className="text-input"
            maxLength={30}
            placeholder={userData.user?.nickname}
            required
            aria-label="Pseudo"
          />
        </div>

        <div>
          <button type="submit">
            <IoIosCheckmarkCircle className="icon-ok-button-container" />
          </button>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setDisplayNicknameEditionForm(false)}
          >
            <IoIosCloseCircle className="icon-close-button-container" />
          </button>
        </div>
      </form>

      {displayNicknameEditionErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de mise à jour"
          popUpText={nicknameEditionErrorMessage}
          setDisplayPopUp={setDisplayNicknameEditionErrorPopUp}
        />
      )}
    </>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
UserNicknameEditForm.propTypes = {
  setDisplayLoader: PropTypes.func.isRequired,
  setDisplayNicknameEditionForm: PropTypes.func.isRequired,
};

export default UserNicknameEditForm;
