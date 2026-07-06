import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const ProfileAvatar = () => {
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();
  const { loadUser } = useContext(AuthContext);
  const [selectedAvatar, setSelectedAvatar] = useState();
  const selectAvatar = (avatar) => {
    setSelectedAvatar(avatar.name);
    console.log(avatar);
  };
  const [avatars, setAvatars] = useState(["avatar1.webp"]);
  useEffect(() => {
    async function fetchAvatars() {
      try {
        const response = await axios.get(`${VITE_API_URL}/user/avatars`);
        setAvatars(response.data);
        console.log(response.data);
      } catch (error) {
        console.log("failed to fetch", error);
      }
    }
    fetchAvatars();
  }, []);
  const confirmAvatar = async () => {
    try {
      const token = localStorage.getItem("access");
      const response = await axios.patch(
        `${VITE_API_URL}/user/avatarpatch/`,
        {
          profileAvatar: selectedAvatar,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(response.data);
      await loadUser();
      navigate("/");
    } catch (error) {
      console.log(error.response?.data);
    }
  };
  return (
    <div className="flex flex-col items-center gap-13 relative top-20 ">
      <p className="text-center text-4xl">Select an Avatar for your Profile</p>
      <div className=" grid grid-cols-3 gap-3 w-md  mx-auto justify-items-center">
        {avatars.map((avatar) => (
          <img
            className={`w-30 h-30 rounded-full object-cover transition-colors duration-1000 ${selectedAvatar == avatar.name ? "ring-4  ring-[#ffef08c2]" : "ring-8  ring-transparent  "}`}
            key={avatar.name}
            onClick={() => selectAvatar(avatar)}
            src={avatar.url}
            alt={avatar.name}
          />
        ))}
      </div>
      <button
        onClick={confirmAvatar}
        className="text-white text-xl  w-fit hover:bg-[#ffef089e] hover:text-black bg-black px-4 py-1 rounded-md -rotate-1"
      >
        Proceed
      </button>
    </div>
  );
};

export default ProfileAvatar;
