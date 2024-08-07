import React, { useEffect, useState } from "react";
import {
  listAllUsers,
  researchInUsersTable,
} from "../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Cookies from "js-cookie";
import UserDetails from "./components/UserDetails";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
// import { nanoid } from "nanoid";
import { useAtom } from "jotai";
import {
  isResearchOnAtom,
  usersListAtom,
  usersListSortingDirectionAtom,
  usersListSortingTypeAtom,
} from "../../../atoms/UsersManagementAtom";
import ModalLoader from "../../../shared/Loader/ModalLoader";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDropupCircle,
  IoIosCheckmarkCircle,
} from "react-icons/io";
import { cleanInput } from "../../../utils/functions/functionsForFormsInputsManagement";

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

  // const inputRef = useRef(null);
  const [researchedString, setResearchedString] = useState(null);
  const [isResearchOn, setIsResarchOn] = useAtom(isResearchOnAtom);

  useEffect(() => {
    setDisplayLoader(true);

    isResearchOn
      ? researchInUsersTable(
          Cookies.get("TokenSession"),
          researchedString,
          setUsersList,
          usersListSortingType,
          usersListSortingDirection,
          setDisplayLoader
        )
      : listAllUsers(
          Cookies.get("TokenSession"),
          usersListSortingType,
          usersListSortingDirection,
          setUsersList,
          setLoadingErrorMessage,
          setDisplayLoadingDataErrorPopUp,
          setDisplayLoader
        );
  }, [
    setUsersList,
    usersListSortingType,
    usersListSortingDirection,
    isResearchOn,
    // researchedString, => Reomved from the dependency array because we don't want the useEffect to be executed
                        // when researchedSttring change its value
  ]);

  const handleUsersListSorting = (column, sortDirection) => {
    setUsersListSortingType(column);
    setUsersListSortingDirection(sortDirection);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsResarchOn(true);

    const cleanedResearchedString = cleanInput(e.target.research.value);

    researchInUsersTable(
      Cookies.get("TokenSession"),
      cleanedResearchedString,
      setUsersList,
      usersListSortingType,
      usersListSortingDirection,
      setDisplayLoader
    );

    // inputRef.current.value = "";
  };

  return (
    <>
      {displayLoader && <ModalLoader />}

      <>
        <div className="page-title-container">
          <h1>Gestion des utilisateurs</h1>
        </div>

        <div className="">
          <h2>Recherche</h2>
          <form onSubmit={handleSearch}>
            {isResearchOn ? (
              <div>
                <button
                  className=""
                  onClick={() => {
                    setIsResarchOn(false);
                    setResearchedString(null);
                    listAllUsers(
                      Cookies.get("TokenSession"),
                      usersListSortingType,
                      usersListSortingDirection,
                      setUsersList,
                      setLoadingErrorMessage,
                      setDisplayLoadingDataErrorPopUp,
                      setDisplayLoader
                    );
                  }}
                >
                  Effacer le filtre : "{researchedString}"
                </button>
              </div>
            ) : (
              <>
                <div>
                  <input
                    // ref={inputRef}
                    type="text"
                    name="research"
                    className="text-input"
                    placeholder="(email, prénom, nom)"
                    onInput={(e) =>
                      setResearchedString(cleanInput(e.target.value))
                    }
                  />
                </div>
                <div>
                  <button type="submit">
                    <IoIosCheckmarkCircle className="icon-ok-button-container" />
                  </button>
                </div>
              </>
            )}
          </form>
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
