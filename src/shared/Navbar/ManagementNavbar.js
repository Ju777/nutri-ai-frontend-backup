import React from "react";
import { useNavigate } from "react-router-dom";

const ManagementNavbar = () => {
  const navigate = useNavigate();

  return (
    <>
      <nav>
        <div>
          <h1>Navigation de la gestion des données</h1>
        </div>

        <div onClick={() => navigate("/management-team/users")}>
          <h2>Utilisateurs</h2>
        </div>

        <div onClick={() => navigate("/management-team/tests")}>
          <h2>Tests</h2>
        </div>
      </nav>
    </>
  );
};

export default ManagementNavbar;
