import React from "react";

import { Outlet } from "react-router-dom";
import ManagementNavbar from "../Navbar/ManagementNavbar";

const ManagementSharedLayout = () => {
  return (
    <>
      <ManagementNavbar />
      <Outlet />
    </>
  );
};

export default ManagementSharedLayout;
