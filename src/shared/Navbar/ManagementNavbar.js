import React from "react";
import { useNavigate } from "react-router-dom";

const ManagementNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav>
      <div>
        <button onClick={() => navigate("/management-team/users-management")}>
          Gestion des utilisateurs
        </button>
      </div>
    </nav>
  );
};

export default ManagementNavbar;
