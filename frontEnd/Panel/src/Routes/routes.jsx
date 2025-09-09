import { createBrowserRouter, redirect } from "react-router-dom";
import Layout from "../Layout";
import Posts from "../Pages/Posts";
import Users from "../Pages/Users";
import Categories from "../Pages/Categories";
import Comments from "../Pages/Comments";
import Home from "../Pages/Home";
import CreatPost from "../Pages/Posts/CreatePost";
import Register from "../Pages/Auth/Register";
import Login from "../Pages/Auth/Login";
import { store } from "../Store/store";
import CreatCategory from "../Pages/Categories/CreateCategory";
import UpdateCategory from "../Pages/Categories/UpdateCategory";
import UpdatePost from "../Pages/Posts/UpdatePost";

export const authLoader = () => {
  const token = store.getState().userSliceReducer.token;

  // const navigate=useNavigate()
  if (!token) {
    return redirect("/login");
    // navigate("/")
  }

  return null;
};
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    loader: authLoader,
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
        element: <UpdatePost />,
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
        element: <CreatCategory />,
      },
      {
        path: "categories/update/:id",
        element: <UpdateCategory />,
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
