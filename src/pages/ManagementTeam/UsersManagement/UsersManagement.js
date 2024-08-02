import React, { useEffect, useState } from "react";
import { listAllUsers } from "../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Cookies from "js-cookie";
import UserDetails from "./components/UserDetails";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
// import { nanoid } from "nanoid";
import { useAtom } from "jotai";
import {
  usersListAtom,
  usersListSortingDirectionAtom,
  usersListSortingTypeAtom,
} from "../../../atoms/UsersManagementAtom";
import ModalLoader from "../../../shared/Loader/ModalLoader";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDropupCircle,
} from "react-icons/io";

const UsersManagement = () => {
  const [usersList, setUsersList] = useAtom(usersListAtom);
  const [displayLoadingDataErrorPopUp, setDisplayLoadingDataErrorPopUp] =
    useState(false);
  const [loadingErrorMessage, setLoadingErrorMessage] = useState(null);

  const [displayLoader, setDisplayLoader] = useState(false);

  const [usersListSortingType, setUsersListSortingType] = useAtom(
    usersListSortingTypeAtom
  );
  const [usersListSortingDirection, setUsersListSortingDirection] = useAtom(
    usersListSortingDirectionAtom
  );

  useEffect(() => {
    setDisplayLoader(true);

    listAllUsers(
      Cookies.get("TokenSession"),
      usersListSortingType,
      usersListSortingDirection,
      setUsersList,
      setLoadingErrorMessage,
      setDisplayLoadingDataErrorPopUp,
      setDisplayLoader
    );
  }, [setUsersList, usersListSortingType, usersListSortingDirection]);

  const handleUsersListSorting = (column, sortDirection) => {
    setUsersListSortingType(column);
    setUsersListSortingDirection(sortDirection);
  };

  return (
    <>
      {displayLoader && <ModalLoader />}

      <>
        <div className="page-title-container">
          <h1>Gestion des utilisateurs</h1>
        </div>
        <div className="user-details-container">
          <div>
            N°{" "}
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("id", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("id", "desc")}
              />
            </div>
          </div>
          <div>
            État{" "}
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("confirmed_at", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("confirmed_at", "desc")}
              />
            </div>
          </div>
          <div>
            Email
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("email", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("email", "desc")}
              />
            </div>
          </div>
          <div>
            Prénom
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("firstname", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("firstname", "desc")}
              />
            </div>
          </div>
          <div>
            Nom
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("lastname", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("lastname", "desc")}
              />
            </div>
          </div>
          <div>
            Rôle
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("role", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("role", "desc")}
              />
            </div>
          </div>
          <div>
            Inscription{" "}
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("created_at", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("created_at", "desc")}
              />{" "}
            </div>
          </div>
          <div>
            {" "}
            Validation{" "}
            <div>
              <IoIosArrowDropupCircle
                onClick={() => handleUsersListSorting("confirmed_at", "asc")}
              />{" "}
              <IoIosArrowDropdownCircle
                onClick={() => handleUsersListSorting("confirmed_at", "desc")}
              />{" "}
            </div>
          </div>
          <div>Actions</div>
        </div>
        <ul>
          {usersList &&
            usersList.map((user) => (
              <>
                <UserDetails
                  user={user}
                  // key={nanoid()}
                  // setDisplayLoader={setDisplayLoader}
                />
              </>
            ))}
        </ul>
      </>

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
