import { nanoid } from "nanoid";
import React, { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { CiCircleCheck } from "react-icons/ci";
import { cleanInput } from "../../../../utils/functions/functionsForFormsInputsManagement";
import { editUserDetailsByAdmin } from "../../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Cookies from "js-cookie";
import { useAtomValue, useSetAtom } from "jotai";
import {
  usersListAtom,
  usersListSortingDirectionAtom,
  usersListSortingTypeAtom,
} from "../../../../atoms/UsersManagementAtom";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import ModalLoader from "../../../../shared/Loader/ModalLoader";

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

  const [editUserDetailsErrorMessage, setUpdateUserDetailsErrorMessage] =
    useState(null);

  const userData = useAtomValue(userDataAtom);

  const [displayLoader, setDisplayLoader] = useState(false);

  const usersListSortingType = useAtomValue(usersListSortingTypeAtom);
  const usersListSortingDirection = useAtomValue(usersListSortingDirectionAtom);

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
      firstname:
        e.target.firstname.value === ""
          ? user.firstname
          : cleanInput(e.target.firstname.value),
      lastname:
        e.target.lastname.value === ""
          ? user.lastname
          : cleanInput(e.target.lastname.value),
      role: role,
    };

    editUserDetailsByAdmin(
      Cookies.get("TokenSession"),
      user.id,
      userToBeUpdatedData,
      setDisplayUserDetailsEditForm,
      setUsersList,
      usersListSortingType,
      usersListSortingDirection,
      setDisplayUpdateUserDetailsErrorPopUp,
      setUpdateUserDetailsErrorMessage,
      setDisplayLoader
    );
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
                name="firstname"
                className="font-black"
                placeholder={user.firstname}
              />
            </div>
            <div>
              <input
                type="text"
                name="lastname"
                className="font-black"
                placeholder={user.lastname}
              />
            </div>

            {/* In order to prevent the current admin to disable is own access, here is make not possible for him to edit his own role */}
            {/* This has to be done by another admin */}
            {user.id === userData.id ? (
              <>
                <div>{user.role}</div>
              </>
            ) : (
              <div>
                <select
                  name="role"
                  id="role"
                  defaultValue={user.role === "user" ? "user" : "admin"}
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
        <PopUpInfo
          popUpTitle="Erreur à la connexion."
          popUpText={editUserDetailsErrorMessage}
          setDisplayPopUp={setDisplayUpdateUserDetailsErrorPopUp}
        />
      )}
    </>
  );
};

export default UserDetailsEditFormByAdmin;
