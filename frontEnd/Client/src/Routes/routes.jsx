import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Register from "../Pages/Auth/Register";
import Home from "../Pages/Home";
import Post from "../Pages/Post";
import Category from "../Pages/Category";
import Login from "../Pages/Auth/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "post",
        element: <Post />,
      },
      {
        path: "post-details:/id",
        element: <Post />,
      },
      {
        path: "category",
        element: <Category />,
      },
    ],
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/Login",
    element: <Login />,
  },
]);
