import React from "react";
import Modal from "../UI/Modal/Modal";
import Button from "../UI/Button/Button";

const PopUpInfo = ({
  popUpTitle,
  popUpText,
  setDisplayPopUp,
}) => {
  return (
    <Modal
      title={popUpTitle}
      onClose={() => setDisplayPopUp(false)}
      actions={
        <Button
          variant="primary"
          onClick={() => setDisplayPopUp(false)}
        >
          OK
        </Button>
      }
    >
      {popUpText}
    </Modal>
  );
};

export default PopUpInfo;