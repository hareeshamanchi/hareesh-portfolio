import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const container = document.getElementById("root");
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (container.hasChildNodes() && container.innerHTML.trim() !== "<!--app-html-->") {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
