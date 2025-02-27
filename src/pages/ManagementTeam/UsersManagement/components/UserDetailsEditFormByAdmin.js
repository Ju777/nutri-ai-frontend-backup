import { nanoid } from "nanoid";
import React, { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { CiCircleCheck } from "react-icons/ci";
import { cleanInput } from "../../../../utils/functions/functionsForFormsInputsManagement";
import { editUserDetailsByAdmin } from "../../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import { useAtomValue, useSetAtom } from "jotai";
import {
  isResearchOnAtom,
  usersListAtom,
  usersListSortingDirectionAtom,
  usersListSortingTypeAtom,
} from "../../../../atoms/UsersManagementAtom";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import ModalLoader from "../../../../shared/Loader/ModalLoader";
import PropTypes from "prop-types";

const UserDetailsEditFormByAdmin = ({
  user,
  dateTimeOptions,
  setDisplayUserDetailsEditForm,
}) => {
  const setUsersList = useSetAtom(usersListAtom);

  const [
    displayUpdateUserDetailsErrorPopUp,
    setDisplayUpdateUserDetailsErrorPopUp,
  ] = useState(false);

  const [updateUserDetailsErrorMessage, setUpdateUserDetailsErrorMessage] =
    useState(null);

  const [
    displayUpdateUserDetailsSuccessPopUp,
    setDisplayUpdateUserDetailsSuccessPopUp,
  ] = useState(false);

  const userData = useAtomValue(userDataAtom);

  const [displayLoader, setDisplayLoader] = useState(false);

  const usersListSortingType = useAtomValue(usersListSortingTypeAtom);
  const usersListSortingDirection = useAtomValue(usersListSortingDirectionAtom);

  const setIsResearchOn = useSetAtom(isResearchOnAtom);

  const [displayRoleUpdateWarningPopUp, setDisplayRoleUpdateWarningPopUp] =
    useState(false);
  const [selectedRole, setSelectedRole] = useState(user.role);
  const [tempRole, setTempRole] = useState(null); // Stocke le rôle avant confirmation

  const handleEdit = (e) => {
    e.preventDefault();

    setDisplayLoader(true);

    let role;

    if (e.target.role && e.target.role.value === "user") {
      role = 0;
    }
    if (e.target.role && e.target.role.value === "admin") {
      role = 1;
    }
    if (!e.target.role) {
      role = user.role;
    }

    const userToBeUpdatedData = {
      id: user.id,
      nickname:
        e.target.nickname.value === ""
          ? user.nickname
          : cleanInput(e.target.nickname.value),
      role: role,
    };

    editUserDetailsByAdmin(
      user.id,
      userToBeUpdatedData,
      setUsersList,
      usersListSortingType,
      usersListSortingDirection,
      setDisplayUpdateUserDetailsErrorPopUp,
      setUpdateUserDetailsErrorMessage,
      setDisplayUpdateUserDetailsSuccessPopUp,
      setDisplayLoader,
      setIsResearchOn
    );
  };

  const handleRoleChange = (e) => {
    setTempRole(e.target.value); // Enregistre temporairement la nouvelle valeur
    setDisplayRoleUpdateWarningPopUp(true); // Affiche le pop-up de confirmation
  };

  const confirmRoleUpdate = () => {
    setSelectedRole(tempRole); // Applique le changement
    setDisplayRoleUpdateWarningPopUp(false);

    // 🔹 Ici, ajoute l'appel à la fonction qui met à jour le rôle dans la BDD
    console.log("Rôle mis à jour :", tempRole);
  };

  const cancelRoleUpdate = () => {
    setDisplayRoleUpdateWarningPopUp(false);
    setTempRole(null); // Réinitialise la valeur temporaire
  };

  return (
    <>
      {displayLoader && <ModalLoader />}

      <li key={nanoid()}>
        <form onSubmit={handleEdit}>
          <div className="user-details-edition-container">
            <div>{user.id}</div>
            <div>{user.confirmed_at ? "actif" : "inactif"}</div>
            <div>{user.email}</div>
            <div>
              <input
                type="text"
                name="nickname"
                className="font-black"
                placeholder={user.nickname}
              />
            </div>

            {/* In order to prevent the current admin to disable is own access, it's made not possible for him to edit his own role. This has to be done from another admin account. */}

            {user.id === userData.id ? (
              <div>{user.role}</div>
            ) : (
              <div>
                <select
                  name="role"
                  id="role"
                  value={selectedRole}
                  onChange={handleRoleChange}
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            )}

            <div>
              le{" "}
              {new Date(user.created_at).toLocaleString(
                "fr-FR",
                dateTimeOptions
              )}
            </div>
            <div>
              le{" "}
              {new Date(user.confirmed_at).toLocaleString(
                "fr-FR",
                dateTimeOptions
              )}
            </div>
            <div>
              <IoIosCloseCircleOutline
                onClick={() => setDisplayUserDetailsEditForm(false)}
                color="red"
              />
              <button>
                <CiCircleCheck type="submit" color="green" />
              </button>
            </div>
          </div>
        </form>
      </li>

      {displayUpdateUserDetailsErrorPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Une erreur s'est produite.</div>
            <div id="pop-up-text-container">
              {updateUserDetailsErrorMessage}
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayUpdateUserDetailsErrorPopUp(false);
                  setDisplayUserDetailsEditForm(false);
                }}
                className="font-dark-blue1 background-color-red"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {displayUpdateUserDetailsSuccessPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Confirmation</div>
            <div id="pop-up-text-container">
              Utilisateur mis à jour avec succès
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayUpdateUserDetailsSuccessPopUp(false);
                  setDisplayUserDetailsEditForm(false);
                }}
                className="font-dark-blue1 background-color-red"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {displayRoleUpdateWarningPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Modification du rôle</div>
            <div id="pop-up-text-container">
              Confirmez-vous le changement de rôle en{" "}
              <strong>{tempRole}</strong> ?
            </div>
            <div>
              <button
                onClick={confirmRoleUpdate}
                className="font-dark-blue1 background-color-green"
              >
                OUI
              </button>
              <button
                onClick={cancelRoleUpdate}
                className="font-dark-blue1 background-color-red"
              >
                NON
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
UserDetailsEditFormByAdmin.propTypes = {
  user: PropTypes.func.isRequired,
  dateTimeOptions: PropTypes.func.isRequired,
  setDisplayUserDetailsEditForm: PropTypes.func.isRequired,
};

export default UserDetailsEditFormByAdmin;
