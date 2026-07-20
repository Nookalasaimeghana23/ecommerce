import { createBrowserRouter } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Menu from "../Navbar/Menu";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import About from "../Pages/About";
import Homepage from "../Home/Homepage";
import Layout from "../Layout/Layout";
import { Outlet } from 'react-router-dom'
import Information from "../Info/Information";


const Map = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "Information",
        element: <Information/>,
      }
    ],
  },
]);
export default Map;