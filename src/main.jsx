import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Auth from "./components/Auth";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <Routes>
      <Route path="/login" element={<Auth />} />
      <Route path="/" element={<App />} />
    </Routes>
  </HashRouter>,
);
