import React from "react";
import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <main className="flex-1">
      <div id="main" className="max-w-7xl mx-auto px-6 py-8 min-h-screen">
        <Outlet />
      </div>
    </main>
  );
};

export default Main;
