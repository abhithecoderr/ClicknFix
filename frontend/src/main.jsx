import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Explore from "./pages/Explore.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Complaint from "./pages/ComplaintPage.jsx";
import Analytics from "./pages/Analytics.jsx";
import Town from "./pages/TownPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/complaint/:id", element: <Complaint /> },
      { path: "/town/:id", element: <Town/> },

      { path: "/explore", element: <Explore /> },
      { path: "/analytics", element: <Analytics /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
