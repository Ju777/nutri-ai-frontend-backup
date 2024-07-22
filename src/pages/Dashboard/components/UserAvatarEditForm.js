import React, { useState } from "react";
import { editUserAvatar } from "../../../utils/functions/functionsForUserAccount";
import { useAtom } from "jotai";
import { userDataAtom } from "../../../atoms/SessionAtom";
import Cookies from "js-cookie";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";
import ModalLoader from "../../../shared/Loader/ModalLoader";

const UserAvatarEditForm = () => {
  const [userData, setUserData] = useAtom(userDataAtom);

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewSource, setPreviewSource] = useState("");

  const [
    displayUpdateUserAvatarErrorPopUp,
    setDisplayUpdateUserAvatarErrorPopUp,
  ] = useState(false);

  const [updateUserAvatarErrorMessage, setUpdateUserAvatarErrorMessage] =
    useState(null);

  const [displayFileSizeExceededPopUp, setDisplayFileSizeExceededPopUp] =
    useState(false);

  const [displayFileTypeNotValidPopUp, setDisplayFileTypeNotValidPopUp] =
    useState(false);

  const [displayLoader, setDisplayLoader] = useState(false);

  const navigate = useNavigate();

  const maxFileSize = 1024 * 1024; // 1 MB

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    // console.log(file.type);

    isFileTypeValid(file) && compressAndResizeFile(file);
  };

  const isFileTypeValid = (file) => {
    if (file.type.startsWith("image/")) {
      return true;
    } else {
      setDisplayFileTypeNotValidPopUp(true);
      return false;
    }
  };

  const compressAndResizeFile = async (file) => {
    const options = {
      maxSizeMB: maxFileSize,
      maxWidthOrHeight: 150,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      // console.log(
      //   "compressedFile instanceof Blob",
      //   compressedFile instanceof Blob
      // );
      // console.log(
      //   `compressedFile size ${compressedFile.size / 1024 / 1024} MB`
      // );
      previewFile(compressedFile);
      setSelectedImage(compressedFile);
    } catch (error) {
      console.log(error);
    }
  };

  const previewFile = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setPreviewSource(reader.result);
    };
  };

  const handleEditAvatar = (e) => {
    e.preventDefault();

    setDisplayLoader(true);

    const formData = new FormData();
    formData.append("avatar", selectedImage);

    editUserAvatar(
      Cookies.get("TokenSession"),
      userData,
      formData,
      setUserData,
      setDisplayUpdateUserAvatarErrorPopUp,
      setUpdateUserAvatarErrorMessage,
      navigate
    );
  };

  return (
    <>
      {displayLoader ? (
        <ModalLoader />
      ) : (
        <div className="form-container">
          <div className="title-container">
            <h1>Changer la photo de profil</h1>
          </div>
          <form onSubmit={handleEditAvatar}>
            <input
              type="file"
              name="avatar"
              onChange={handleFileInputChange}
              accept="image/*"
              required
            />
            <div className="image-preview">
              {previewSource ? (
                <img
                  src={previewSource}
                  alt="chosen"
                  style={{ display: "block" }}
                />
              ) : (
                <span>No image selected</span>
              )}
            </div>

            <div>
              <button type="submit">
                <IoIosCheckmarkCircle className="icon-ok-button-container" />
              </button>
            </div>
            <div>
              <IoIosCloseCircle
                className="icon-close-button-container"
                onClick={() => navigate("/user-details")}
              />
            </div>
          </form>
        </div>
      )}

      {displayUpdateUserAvatarErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={updateUserAvatarErrorMessage}
          setDisplayPopUp={setDisplayUpdateUserAvatarErrorPopUp}
        />
      )}

      {displayFileSizeExceededPopUp && (
        <PopUpInfo
          popUpTitle="Fichier trop volumineux"
          popUpText={
            "La taille de votre fichier ne doit pas dépasser 5 MB. Merci de choisir un autre fichier."
          }
          setDisplayPopUp={setDisplayFileSizeExceededPopUp}
        />
      )}

      {displayFileTypeNotValidPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de fichier"
          popUpText={
            "Le fichier choisi n'est pas une image, merci de choisir un fichier image."
          }
          setDisplayPopUp={setDisplayFileTypeNotValidPopUp}
        />
      )}
    </>
  );
};

export default UserAvatarEditForm;
