import React from "react";
import { useNavigate } from "react-router-dom";

const ManagementNavbar = () => {
  const navigate = useNavigate();

  return (
    <>
      <nav>
        <div onClick={() => navigate("/management-team/users")}>
          <h2>Gestion des utilisateurs</h2>
        </div>

        <div onClick={() => navigate("/management-team/tests")}>
          <h2>Zone de tests</h2>
        </div>
      </nav>
    </>
  );
};

export default ManagementNavbar;
