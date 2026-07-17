import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import { RoughRectangle } from "../components/graphics/RoughBox";
import Thought from "../components/Thought";
import { Routes, Route } from "react-router-dom";
import Problems from "../components/Problems";
import PostitNote from "../components/PostitNote";
import Home from "../Pages/Home";
import Notes from "../Pages/Notes";
import DataStructures from "../Pages/DataStructures";
import Algorithms from "../Pages/Algorithms";
import AuthContext from "../context/AuthContext";
import RecentNotes from "../components/RecentNotes";

const App = () => {
  const { authUser, loading, isLoggedIn } = useContext(AuthContext);
  return (
    <div className="flex flex-col gap-8">
      <div className="flex w-[90%] mt-10 self-center flex-row justify-between">
        <Thought className=" tracking-wide self-center wrap-break-word md:max-w-sm lg:max-w-lg " />

        <RecentNotes className="text-2xl flex w-sm" />
      </div>
      <div className="flex flex-row align-middle justify-center mx-auto gap-38 w-[80%] ">
        <RoughRectangle>
          <Problems />
        </RoughRectangle>

        <PostitNote className="self-center" />
      </div>
    </div>
  );
};

export default App;
