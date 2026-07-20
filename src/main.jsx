import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import Map from "./Components/Pages/Map";
import AuthContext from "./Context/authContext"; // Import the provider

createRoot(document.getElementById("root")).render(
  <AuthContext>
    <RouterProvider router={Map} />
  </AuthContext>
);