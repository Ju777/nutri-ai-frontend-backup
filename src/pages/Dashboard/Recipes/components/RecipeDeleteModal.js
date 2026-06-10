import React from "react";
import Button from "../../../../shared/UI/Button/Button";

const RecipeDeleteModal = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg animate-[fadeIn_0.2s_ease-out]">
        <h3 className="text-lg font-bold mb-3">Supprimer la recette ?</h3>

        <p className="text-sm mb-5 text-gray-600">
          Cette action est définitive.
        </p>

        <div className="flex justify-end gap-3">
          <Button variant="danger" onClick={onConfirm}>
            Oui
          </Button>

          <Button variant="ghost" onClick={onCancel}>
            Non
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDeleteModal;
