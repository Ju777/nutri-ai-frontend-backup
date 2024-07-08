import React from "react";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import GlobalNavbar from "../Navbar/GlobalNavbar";

const GlobalSharedLayout = () => {
  return (
    <>
      <GlobalNavbar />
      <Main />
      <Footer />
    </>
  );
};

export default GlobalSharedLayout;
