import React from "react";
import Navbar from "../components/Navbar";
// import { RoughRectangle } from "../components/RoughBox";
// import Thought from "../components/Thought";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Problems from "../components/Problems";
import PostitNote from "../components/PostitNote";
import Home from "../Pages/Home";
import Notes from "../Pages/Notes";
import DataStructures from "../Pages/DataStructures";
import Algorithms from "../Pages/Algorithms";
import Layouts from "./Layouts";

const router = createBrowserRouter([
  {
    element: <Layouts />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/notes", element: <Notes /> },
      { path: "/algorithms", element: <Algorithms /> },
      { path: "/datastructures", element: <DataStructures /> },
    ],
  },
]);
const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
