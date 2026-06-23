import React from "react";
import Navbar from "../components/Navbar";
import { RoughRectangle } from "../components/RoughBox";
import Thought from "../components/Thought";
import { Routes, Route } from "react-router-dom";
import Problems from "../components/Problems";
import PostitNote from "../components/PostitNote";
import Home from "../Pages/Home";
import Notes from "../Pages/Notes";
import DataStructures from "../Pages/DataStructures";
import Algorithms from "../Pages/Algorithms";

const App = () => {
  return (
    <>
      <div className="flex w-[90%]  self-center flex-row justify-between">
        <Thought className=" tracking-wide self-center wrap-break-word md:max-w-sm lg:max-w-md " />
      </div>
      <div className="flex flex-row align-middle justify-center mx-auto gap-38 w-[80%] ">
        <RoughRectangle>
          <Problems />
        </RoughRectangle>
        <PostitNote className="self-center" />
      </div>
    </>
  );
};

export default App;
