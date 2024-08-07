import { nanoid } from "nanoid";
import React, { useState } from "react";
import UserDetailsEditFormByAdmin from "./UserDetailsEditFormByAdmin";
import { MdDelete } from "react-icons/md";
import {
  deleteUser,
  unconfirmUserAccount,
} from "../../../../utils/functions/functionsForManagementTeam/functionsForUsersManagement";
import Cookies from "js-cookie";
import { useAtomValue, useSetAtom } from "jotai";
import { userDataAtom } from "../../../../atoms/SessionAtom";
import {
  usersListAtom,
  usersListSortingDirectionAtom,
  usersListSortingTypeAtom,
} from "../../../../atoms/UsersManagementAtom";
import PopUpInfo from "../../../../shared/PopUps/PopUpInfo";
import { CiNoWaitingSign } from "react-icons/ci";
import { FaArrowCircleUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { resendConfirmationEmail } from "../../../../utils/functions/functionsForSessionManagement";
import ModalLoader from "../../../../shared/Loader/ModalLoader";

const UserDetails = ({ user }) => {
  const [displayUserDetailsEditForm, setDisplayUserDetailsEditForm] =
    useState(false);

  const userData = useAtomValue(userDataAtom);
  const setUsersList = useSetAtom(usersListAtom);
  const [displayDeleteUserWarningPopUp, setDisplayDeleteUserWarningPopUp] =
    useState(false);
  const [deleteResultErrorMessage, setDeleteResultErrorMessage] =
    useState(null);
  const [displayDeleteResultErrorPopUp, setDisplayDeleteResultErrorPopUp] =
    useState(false);

  const [
    displayUnconfirmUserWarningPopUp,
    setDisplayUnconfirmUserWarningPopUp,
  ] = useState(false);

  const [displayEmailSentPopUp, setDisplayEmailSentPopUp] = useState(false);

  const [emailSentErrorMessage, setEmailSentErrorMessage] = useState(null);

  const [displayEmailSentErrorPopUp, setDisplayEmailSentErrorPopUp] =
    useState(false);

  const [displayUnconfirmUserErrorPopUp, setDisplayUnconfirmUserErrorPopUp] =
    useState(null);

  const [unconfirmUserErrorMessage, setUnconfirmUserErrorMessage] =
    useState(false);

  const usersListSortingType = useAtomValue(usersListSortingTypeAtom);
  const usersListSortingDirection = useAtomValue(usersListSortingDirectionAtom);

  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  const dateTimeOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    // timeZoneName: 'short'
  };

  return (
    <>
      {displayLoader && <ModalLoader />}

      {displayUserDetailsEditForm ? (
        <>
          <UserDetailsEditFormByAdmin
            user={user}
            dateTimeOptions={dateTimeOptions}
            setDisplayUserDetailsEditForm={setDisplayUserDetailsEditForm}
          />
        </>
      ) : (
        <>
          <li
            key={nanoid()}
            onClick={() => setDisplayUserDetailsEditForm(true)}
          >
            <div className="user-details-container">
              <div>{user.id}</div>
              <div>{user.confirmed_at ? "actif" : "inactif"}</div>
              <div>{user.email}</div>
              <div>{user.firstname}</div>
              <div>{user.lastname}</div>
              <div>{user.role}</div>
              <div>
                le{" "}
                {new Date(user.created_at).toLocaleString(
                  "fr-FR",
                  dateTimeOptions
                )}
              </div>
              <div>
                {user.confirmed_at ? (
                  <>
                    le{" "}
                    {new Date(user.confirmed_at).toLocaleString(
                      "fr-FR",
                      dateTimeOptions
                    )}
                  </>
                ) : (
                  <>non confirmé</>
                )}
              </div>
              <div>
                {/* <LuPencilLine
                  onClick={() => setDisplayUserDetailsEditForm(true)}
                /> */}

                {/* This will prevent the current admin to delete his own acount */}
                {user.id !== userData.id && (
                  <>
                    {user.confirmed_at ? (
                      <CiNoWaitingSign
                        onClick={() =>
                          setDisplayUnconfirmUserWarningPopUp(true)
                        }
                      />
                    ) : (
                      <FaArrowCircleUp
                        onClick={() => {
                          setDisplayLoader(true);
                          resendConfirmationEmail(
                            user.email,
                            setDisplayEmailSentPopUp,
                            setEmailSentErrorMessage,
                            setDisplayEmailSentErrorPopUp,
                            setDisplayLoader
                          );
                        }}
                      />
                    )}

                    <MdDelete
                      onClick={() => setDisplayDeleteUserWarningPopUp(true)}
                    />
                  </>
                )}
              </div>
            </div>
          </li>
        </>
      )}

      {displayUnconfirmUserWarningPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Attention</div>
            <div id="pop-up-text-container">
              Pour réactiver ce compte ultérieurement, vous devrez renvoyer
              l'email de confirmation de compte. Poursuivre ?
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayLoader(true);
                  unconfirmUserAccount(
                    Cookies.get("TokenSession"),
                    user,
                    setUsersList,
                    usersListSortingType,
                    usersListSortingDirection,
                    setDisplayUnconfirmUserWarningPopUp,
                    setDisplayUnconfirmUserErrorPopUp,
                    setUnconfirmUserErrorMessage,
                    setDisplayLoader
                  );
                }}
                className="font-dark-blue1 background-color-red"
              >
                OUI
              </button>
              <button
                onClick={() => {
                  setDisplayUnconfirmUserWarningPopUp(false);
                }}
                className="font-dark-blue1 background-color-red"
              >
                NON
              </button>
            </div>
          </div>
        </div>
      )}

      {displayDeleteUserWarningPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Attention</div>
            <div id="pop-up-text-container">
              Cette suppression est irréversible. Poursuivre ?
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayLoader(true);
                  deleteUser(
                    Cookies.get("TokenSession"),
                    user,
                    setUsersList,
                    usersListSortingType,
                    usersListSortingDirection,
                    setDisplayDeleteUserWarningPopUp,
                    setDeleteResultErrorMessage,
                    setDisplayDeleteResultErrorPopUp,
                    setDisplayLoader
                  );
                }}
                className="font-dark-blue1 background-color-red"
              >
                OUI
              </button>
              <button
                onClick={() => {
                  setDisplayDeleteUserWarningPopUp(false);
                }}
                className="font-dark-blue1 background-color-red"
              >
                NON
              </button>
            </div>
          </div>
        </div>
      )}

      {displayEmailSentPopUp && (
        <div id="pop-up-modal-container">
          <div id="pop-up-container">
            <div id="pop-up-title-container">Email envoyé !</div>
            <div id="pop-up-text-container">
              S'il n'apparaît pas dans la boîte de réception de l'utilisateur,
              lui rappeler de vérifier ses messages indésirables.
            </div>

            <div>
              <button
                onClick={() => {
                  setDisplayEmailSentPopUp(false);
                  navigate("/management-team/users");
                }}
                className="font-dark-blue1 background-color-red"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {displayEmailSentErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de l'envoi"
          popUpText={emailSentErrorMessage}
          setDisplayPopUp={setDisplayEmailSentErrorPopUp}
        />
      )}

      {displayUnconfirmUserErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur lors de la désactivation"
          popUpText={unconfirmUserErrorMessage}
          setDisplayPopUp={setDisplayUnconfirmUserErrorPopUp}
        />
      )}

      {displayDeleteResultErrorPopUp && (
        <PopUpInfo
          popUpTitle="Impossible de supprimer"
          popUpText={deleteResultErrorMessage}
          setDisplayPopUp={setDisplayDeleteResultErrorPopUp}
        />
      )}
    </>
  );
};

export default UserDetails;
