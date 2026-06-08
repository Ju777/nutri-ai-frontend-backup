import React from "react";
import { Outlet } from "react-router-dom";
import ManagementNavbar from "../Navbar/ManagementNavbar";

const ManagementSharedLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ADMIN NAVBAR */}
      <ManagementNavbar />

      {/* CONTENT */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ManagementSharedLayout;
