import React from "react";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import GlobalNavbar from "../Navbar/GlobalNavbar";

const GlobalSharedLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GlobalNavbar />
      <Main />
      <Footer />
    </div>
  );
};

export default GlobalSharedLayout;
