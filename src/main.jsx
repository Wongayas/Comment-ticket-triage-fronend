import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Comments from "./Comments.jsx";
import SubmissionForm from "./Submissions.jsx";
import Tickets from "./Tickets.jsx";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Header from "./Header.jsx";
import "./Content.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
