import React, { useState } from "react";
import { updateUserAvatar } from "../../../utils/functions/functionsForUserAccount";
import { useAtom, useAtomValue } from "jotai";
import { userDataAtom } from "../../../atoms/SessionAtom";
import Cookies from "js-cookie";
import PopUpInfo from "../../../shared/PopUps/PopUpInfo";
import { useNavigate } from "react-router-dom";

const UpdateAvatarForm = () => {
  const [userData, setUserData] = useAtom(userDataAtom);

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewSource, setPreviewSource] = useState("");

  const [
    displayUpdateUserAvatarErrorPopUp,
    setDisplayUpdateUserAvatarErrorPopUp,
  ] = useState(false);

  const [updateUserAvatarErrorMessage, setUpdateUserAvatarErrorMessage] =
    useState(null);

  const navigate = useNavigate();

  const handleUpdateAvatar = (e) => {
    e.preventDefault();
    if (!selectedImage) return;
    const formData = new FormData();
    formData.append("avatar", selectedImage);

    updateUserAvatar(
      Cookies.get("TokenSession"),
      userData,
      formData,
      setUserData,
      setDisplayUpdateUserAvatarErrorPopUp,
      setUpdateUserAvatarErrorMessage,
      navigate
    );

    navigate("/user-details");
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    previewFile(file);
    setSelectedImage(file);
  };

  const previewFile = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setPreviewSource(reader.result);
    };
  };

  return (
    <>
      <h1>Ajout d'avatar</h1>
      <form onSubmit={handleUpdateAvatar}>
        <input
          type="file"
          name="avatar"
          onChange={handleFileInputChange}
          accept="image/*"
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
        <button type="submit">Upload Image</button>
      </form>

      {displayUpdateUserAvatarErrorPopUp && (
        <PopUpInfo
          popUpTitle="Erreur de récupération des données"
          popUpText={updateUserAvatarErrorMessage}
          setDisplayPopUp={setDisplayUpdateUserAvatarErrorPopUp}
        />
      )}
    </>
  );
};

export default UpdateAvatarForm;
