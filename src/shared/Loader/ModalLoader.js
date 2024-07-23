import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

const ModalLoader = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  return (
    <>
      <div id="modal-loader-container">
        <div id="loader-container">
          <div id="loader-text">Un instant ...</div>
          <ClipLoader
            color={"#FFFFFF"}
            loading={true}
            // cssOverride={override}
            size={75}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      </div>
    </>
  );
};

export default ModalLoader;
