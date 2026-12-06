import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import "./index.css";
import App from "./App.jsx";
import Login from "./components/Login.jsx";
import Create from "./components/Create.jsx";
import { AuthProvider } from "./context/AuthContext";
//import Signup from "./components/Signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Posts from "./components/Posts.jsx";
import Article from "./components/Article.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "posts/:id",
        element: <Article />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "create",
            element: <Create />,
          },
          {
            path: "post",
            element: <Posts />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
