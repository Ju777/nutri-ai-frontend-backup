import React from "react";
import PropTypes from "prop-types";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDropupCircle,
} from "react-icons/io";

const RecipesListHeader = ({ onSort, isActiveSort }) => {
  return (
    <div className="flex items-center justify-between py-2 border-b border-green-900/10">
      <div className="flex items-center gap-2">
        <span>Nom</span>

        <button
          type="button"
          onClick={() => onSort("title", "asc")}
          className={`px-2 py-1 rounded ${
            isActiveSort("title", "asc")
              ? "bg-green-500 text-white"
              : "text-gray-500 hover:text-green-700"
          }`}
        >
          <IoIosArrowDropupCircle />
        </button>

        <button
          type="button"
          onClick={() => onSort("title", "desc")}
          className={`px-2 py-1 rounded ${
            isActiveSort("title", "desc")
              ? "bg-green-500 text-white"
              : "text-gray-500 hover:text-green-700"
          }`}
        >
          <IoIosArrowDropdownCircle />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span>Date de création</span>

        <button
          type="button"
          onClick={() => onSort("created_at", "asc")}
          className={`px-2 py-1 rounded ${
            isActiveSort("created_at", "asc")
              ? "bg-green-500 text-white"
              : "text-gray-500 hover:text-green-700"
          }`}
        >
          <IoIosArrowDropupCircle />
        </button>

        <button
          type="button"
          onClick={() => onSort("created_at", "desc")}
          className={`px-2 py-1 rounded ${
            isActiveSort("created_at", "desc")
              ? "bg-green-500 text-white"
              : "text-gray-500 hover:text-green-700"
          }`}
        >
          <IoIosArrowDropdownCircle />
        </button>
      </div>
    </div>
  );
};

RecipesListHeader.propTypes = {
  onSort: PropTypes.func.isRequired,
  isActiveSort: PropTypes.func.isRequired,
};

export default RecipesListHeader;
