import React, { useContext, useEffect } from "react";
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
import HomeAnimation from "../components/graphics/HomeAnimation";
import HomePageImg from "../src/assets/HomePageImg.webp";

const App = () => {
  const { authUser, loading, isLoggedIn, loadUser } = useContext(AuthContext);

  return (
    <div className="flex flex-row mt-10 gap-8">
      <div className="flex w-[50%]  justify-between  h-[calc(100dvh-150px)]   flex-col ">
        <Thought className=" tracking-wide pt-10 pl-6 wrap-break-word md:max-w-sm lg:max-w-lg " />

        <RecentNotes className="text-xl border-black/50  flex-col items-center  p-3 border-2 my-auto  border-dashed rounded-lg w-[80%]   mx-auto flex max-h-[45%]" />
      </div>
      <img className="w-100 h-100 mx-auto " src={HomePageImg} />
    </div>
  );
};

export default App;
