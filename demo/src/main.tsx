import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@sonicdelay/sdui/tailwind.css";
import "@sonicdelay/sdui/scss";
import "./demo.scss";
import { App } from "./App";

const element = document.getElementById("root");
if (!element) throw new Error("Missing #root element");

createRoot(element).render(
  <StrictMode>
    <App />
  </StrictMode>
);
