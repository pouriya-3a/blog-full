import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Posts from "../Pages/Posts";
import Users from "../Pages/Users";
import Categories from "../Pages/Categories";
import Comments from "../Pages/Comments";
import Home from "../Pages/Home";
import CreatPost from "../Pages/Posts/CreatePost";
import Register from "../Pages/Auth/Register";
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
        path: "posts",
        element: <Posts />,
      },
      {
        path: "posts/create",
        element: <CreatPost />,
      },
      {
        path: "posts/update/:id",
        element: <Posts />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "comments",
        element: <Comments />,
      },
      {
        path: "comments/create",
        element: <Comments />,
      },
      {
        path: "comments/update/:id",
        element: <Comments />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "categories/create",
        element: <Categories />,
      },
      {
        path: "categories/update/:id",
        element: <Categories />,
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
