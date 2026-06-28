import React, { useState } from "react";
import { RoughRectangle } from "./RoughBox";
import { Link, NavLink } from "react-router-dom";
import RegisterorSignin from "../Pages/RegisterorSignin";
const Navbar = ({ className }) => {
  const Navitems = [
    { to: "/", name: "Home" },
    { to: "/notes", name: "Notes" },
    { to: "/algorithms", name: "Algorithms" },
    { to: "/datastructures", name: "data structures" },
  ];

  return (
    <div
      className={` flex w-full mx-auto items-center justify-between  ${className}`}
    >
      <p className="text-[1.8rem] font-medium underline underline-offset-4 ">
        {"AlgoVerse</>"}
      </p>
      <div className="flex text-[1.12rem] items-center gap-9 relative cursor-pointer transition-all duration-300">
        {Navitems.map((item) => {
          return (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "text-black font-medium bg-[#ffef089e] px-2 rounded-md -rotate-1"
                  : "text-black hover:text-[#000000]"
              }
            >
              {item.name}
            </NavLink>
          );
        })}
        <Link to={"/auth/register"} className="bg-black text-white px-3 hover:bg-[#ffef089e] hover:text-black  py- rounded-lg">
          sign in
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
