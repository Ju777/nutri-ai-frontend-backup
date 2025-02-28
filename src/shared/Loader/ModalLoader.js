import { PropTypes } from "prop-types";
import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

const ModalLoader = ({ popUpTitle, popUpText, setDisplayPopUp }) => {
  return (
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
  );
};

// Déclaration des PropTypes pour garantir que les props sont bien transmises et du bon type
ModalLoader.propTypes = {
  popUpTitle: PropTypes.func.isRequired,
  popUpText: PropTypes.func.isRequired,
  setDisplayPopUp: PropTypes.func.isRequired,
};

export default ModalLoader;
