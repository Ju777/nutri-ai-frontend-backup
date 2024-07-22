import React, { useState } from "react";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";
import { useNavigate } from "react-router-dom";
import { editUserDetails } from "../../../utils/functions/functionsForUserAccount";
import Cookies from "js-cookie";
import { useAtomValue } from "jotai";
import { userDataAtom } from "../../../atoms/SessionAtom";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import ModalLoader from "../../../shared/Loader/ModalLoader";

const UserDetailsEditForm = () => {
  const userData = useAtomValue(userDataAtom);
  const navigate = useNavigate();

  const [updateUserDataErrorMessage, setUpdateUserDataErrorMessage] =
    useState(null);

  const [displayUpdateUserDataErrorPopUp, setDisplayUpdateUserDataErrorPopUp] =
    useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setDisplayLoader(true);

    const firstname =
      e.target.firstname.value === ""
        ? userData.firstname
        : cleanInput(e.target.firstname.value);

    const lastname =
      e.target.lastname.value === ""
        ? userData.lastname
        : cleanInput(e.target.lastname.value);

    const newUserData = {
      user: {
        firstname: firstname,
        lastname: lastname,
      },
    };

    editUserDetails(
      Cookies.get("TokenSession"),
      userData.id,
      newUserData,
      setUpdateUserDataErrorMessage,
      setDisplayUpdateUserDataErrorPopUp,
      navigate
    );
  };

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <div className="form-container">
          <form onSubmit={handleUpdate}>
            <div className="title-container">
              <h1>Mise à jour de vos informations</h1>
            </div>

            <div>
              <div>
                <label>Prénom</label>
              </div>
              <div>
                <input
                  type="text"
                  name="firstname"
                  className="text-input"
                  maxLength={50}
                  placeholder={userData.firstname}
                />
              </div>
            </div>

            <div>
              <div>
                <label>Nom</label>
              </div>
              <div>
                <input
                  type="text"
                  name="lastname"
                  className="text-input"
                  maxLength={50}
                  placeholder={userData.lastname}
                />
              </div>
            </div>

            <div>
              <button type="submit">
                <IoIosCheckmarkCircle className="icon-ok-button-container" />
              </button>
            </div>
            <div onClick={() => navigate("/user-details")}>
              <IoIosCloseCircle className="icon-close-button-container" />
            </div>
          </form>
        </div>
      )}

      {displayUpdateUserDataErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={updateUserDataErrorMessage}
          setDisplayPopUp={setDisplayUpdateUserDataErrorPopUp}
        />
      )}
    </>
  );
};

export default UserDetailsEditForm;
