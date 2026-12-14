import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import "../app/Locales/i18n";
import { BrowserRouter } from "react-router-dom";
 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
