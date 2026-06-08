import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/tailwind.css";
import "../src/styles/main-file.scss";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
