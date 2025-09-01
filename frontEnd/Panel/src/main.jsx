import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { router } from "./Routes/routes.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CssBaseline>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </CssBaseline>
  </StrictMode>
);
