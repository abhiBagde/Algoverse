import React from "react";
import Navbar from "../components/Navbar";
// import { RoughRectangle } from "../components/RoughBox";
// import Thought from "../components/Thought";
import {
  RouterProvider,
  UNSAFE_RemixErrorBoundary,
  createBrowserRouter,
} from "react-router-dom";
import Problems from "../components/Problems";
import PostitNote from "../components/PostitNote";
import Home from "../Pages/Home";
import Notes from "../Pages/Notes";
import DataStructures from "../Pages/DataStructures";
import Algorithms from "../Pages/Algorithms";
import Layouts from "./Layouts";
import RegisterorSignin from "../Pages/RegisterorSignin";
import ProfileAvatar from "../Pages/ProfileAvatar";
import ProtectedRoute from "../components/ProtectedRoute";
import SignIn from "../Pages/SignIn";
import GlobalContext, { GlobalProvider } from "../components/globalVar";
import { DSProvider } from "../components/DSGlobal";
const router = createBrowserRouter([
  {
    element: <Layouts />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/notes", element: <Notes /> },
      {
        path: "/algorithms",
        element: (
          <GlobalProvider>
            <Algorithms />
          </GlobalProvider>
        ),
      },
      {
        path: "/datastructures",
        element: (
          <DSProvider>
            <DataStructures />
          </DSProvider>
        ),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [{ path: "/auth/profileavatar", element: <ProfileAvatar /> }],
  },
  {
    path: "/auth/register",
    element: <RegisterorSignin />,
  },
  {
    path: "/auth/signin",
    element: <SignIn />,
  },
]);
const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
