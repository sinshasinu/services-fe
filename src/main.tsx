// Import React and rendering library
import React from "react";
import ReactDOM from "react-dom/client";
// Import router for page navigation
import { BrowserRouter } from "react-router-dom";
// Import toast notifications for user feedback
import { ToastContainer } from "react-toastify";

// Import main App component
import App from "./App";
// Import global styles
import "./index.css";
// Import toast notification styles
import "react-toastify/dist/ReactToastify.css";

// Render the entire app to the DOM
ReactDOM.createRoot(document.getElementById("root")!).render(
  // Enable React strict mode for development warnings
  <React.StrictMode>
    {/* Enable client-side routing */}
    <BrowserRouter>
      {/* Main application component */}
      <App />
      {/* Global toast notification container */}
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar />
    </BrowserRouter>
  </React.StrictMode>
);
