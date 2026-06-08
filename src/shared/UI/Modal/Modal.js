import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";

const Modal = ({ title, children, actions, onClose }) => {
  const dialogRef = useRef(null);

  // Fermer avec ESC (robuste)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      {/* overlay */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* modal */}
      <dialog
        ref={dialogRef}
        open
        className="relative bg-background rounded-2xl shadow-soft w-full max-w-md p-6 mx-4"
      >
        {title && <div className="text-lg font-bold mb-4">{title}</div>}

        <div className="text-sm mb-6">{children}</div>

        {actions && <div className="flex justify-end gap-3">{actions}</div>}
      </dialog>
    </div>
  );
};

Modal.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  actions: PropTypes.node,
  onClose: PropTypes.func,
};

export default Modal;
