import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Layouts = () => {
  return (
    <div className=" ml-17 flex flex-col  m-7">
      <Navbar className=" mb-1 " />
      <Outlet />
    </div>
  );
};

export default Layouts;
