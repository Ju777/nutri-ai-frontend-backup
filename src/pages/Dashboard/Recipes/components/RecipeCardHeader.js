import React from "react";
import { MdDelete } from "react-icons/md";
import { dateTimeOptions } from "../../../../utils/constants/constants";

const RecipeCardHeader = ({ recipe, open, setOpen, setConfirmDelete }) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-green-500/5 border-b border-green-900/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="font-semibold text-green-900 hover:text-green-700 transition flex items-center gap-2"
      >
        <span className="transition-transform duration-200">
          {open ? "▼" : "▶"}
        </span>

        {recipe.title}
      </button>

      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500">
          {new Date(recipe.created_at).toLocaleString("fr-FR", dateTimeOptions)}
        </span>

        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="text-red-500 hover:text-red-700 hover:bg-red-500/10 hover:scale-110 transition-all duration-150"
        >
          <MdDelete style={{ color: "currentColor" }} />
        </button>
      </div>

      <div className="bg-red-500 text-white p-4">TAILWIND TEST</div>
    </div>
  );
};

export default RecipeCardHeader;
