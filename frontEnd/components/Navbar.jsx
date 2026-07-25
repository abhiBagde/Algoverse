import React, { useContext, useState } from "react";
import { RoughRectangle } from "./graphics/RoughBox";
import { Link, NavLink } from "react-router-dom";
import RegisterorSignin from "../Pages/RegisterorSignin";
import AuthContext from "../context/AuthContext";
import ProfileAvatar from "../Pages/ProfileAvatar";
const Navbar = ({ className }) => {
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const { authUser, setAuthUser, loading, isLoggedIn } =
    useContext(AuthContext);
  const Navitems = [
    { to: "/", name: "Home" },
    { to: "/notes", name: "Notes" },
    { to: "/algorithms", name: "Algorithms" },
    { to: "/datastructures", name: "data structures" },
  ];
  const logOut = () => {
    localStorage.clear();
    setAuthUser(null);
  };
  return (
    <div
      className={` flex w-full mx-auto items-center justify-between  ${className}`}
    >
      <p className="text-[1.8rem] font-medium underline underline-offset-4 ">
        {"AlgoVerse</>"}
      </p>
      <div className="flex text-[1.12rem] items-center gap-7 relative cursor-pointer transition-all duration-300">
        {Navitems.map((item) => {
          return (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "text-black font-medium bg-[#ffef089e] px-2 rounded-md transition-normal duration-300 -rotate-1"
                  : "text-black  px-2  "
              }
            >
              {item.name}
            </NavLink>
          );
        })}
        {authUser ? (
          <div className="relative group inline-block z-50">
            {/* Avatar Trigger */}
            <Link className="text-white hover:cursor-pointer rounded-lg">
              <img
                className="w-9 h-9 rounded-full object-cover"
                src={`${VITE_API_URL}/static/avatars/${authUser.profileAvatar}`}
                alt="User Profile"
              />
            </Link>

            {/* Dropdown Menu */}
            {/* Hidden by default, displays as block when the parent 'group' is hovered */}
            <div className="absolute group right-0 top-9 p-2 w-fit bg-white border border-gray-200 rounded-md shadow-lg hidden group-hover:block">
              <ul className="py-1 text-sm text-gray-700">
                <li>
                  <Link
                    to={
                      "/auth/profileavatar"
                    } /* Update this with your actual route */
                    className="block px-4 py-4 hover:bg-gray-100 leading-tight whitespace-nowrap"
                  >
                    Change profile avatar
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => logOut()}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 "
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <Link
            to={"/auth/register"}
            className="bg-black text-white px-3 hover:bg-[#ffef089e] hover:text-black  py- rounded-lg"
          >
            sign in
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
