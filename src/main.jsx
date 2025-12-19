import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { BoxProvider } from "./context/BoxContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <BoxProvider>
        <App />
      </BoxProvider>
    </BrowserRouter>
  </StrictMode>
);
