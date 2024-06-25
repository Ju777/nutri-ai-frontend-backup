import React from "react";
import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <main>
      <div id="main">
        MAIN.js
        <Outlet />
      </div>
    </main>
  );
};

export default Main;
