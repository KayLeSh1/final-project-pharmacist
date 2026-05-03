/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This file is the entry point of the React application.
  It connects the App component to the root element in index.html.
  It also wraps the app in BrowserRouter so page routing works.
*/

// Import React for using React features.
import React from "react";

// Import ReactDOM so the React app can render in the browser.
import ReactDOM from "react-dom/client";

// Import the main App component.
import App from "./App";

// Import global CSS styles for the whole application.
import "./index.css";

// Import BrowserRouter to enable routing/navigation.
import { BrowserRouter } from "react-router-dom";

// Render the React application inside the root element.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* BrowserRouter allows the app to move between pages. */}
    <BrowserRouter>
      {/* App contains the routes, pages, and layout. */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);