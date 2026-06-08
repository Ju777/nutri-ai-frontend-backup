import React from "react";
import { useNavigate } from "react-router-dom";

const ManagementNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="border-b border-green-900/10 bg-background">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-4">
        <button
          onClick={() => navigate("/management-team/users-management")}
          className="text-sm font-semibold text-green-900 hover:text-green-700 transition"
        >
          Gestion utilisateurs
        </button>
      </div>
    </nav>
  );
};

export default ManagementNavbar;
