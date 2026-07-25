import axios from "axios";
import React, { useEffect, useContext, useState } from "react";

import AuthContext from "../context/AuthContext";
const NoteSidebar = ({
  className,
  setModalDeleteOpen,
  noteList,
  activeNote,
  setActiveNote,
  setModalCreateOpen,
}) => {
  const { loadUser } = useContext(AuthContext);
  useEffect(() => {
    loadUser();
  }, [noteList]);
  return (
    <div className={`${className} pt-1 gap-4 `}>
      <p className="text-lg  ">Notes :</p>

      <ul className="ml-2 overflow-x-hidden scrollbar-none overflow-scroll flex flex-col items-center gap-2  ">
        {noteList.map((note) => (
          <li key={note.noteId}>
            <button
              className={` text-md transition-transform hover:cursor-pointer border-b-2 w-fit px-2 border-black/50 border-dotted p-1 ${activeNote === note.noteId ? "bg-yellow-200 rounded-md -rotate-1" : ""}`}
              onClick={() => setActiveNote(note.noteId)}
            >
              {note.title}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col  w-full mt-auto text-center  ">
        <button
          onClick={() => setModalCreateOpen(true)}
          className="bg-[#464646] hover:cursor-pointer  text-white py-1 rounded m-1"
        >
          Create Note
        </button>

        <button
          onClick={() => (!activeNote ? <></> : setModalDeleteOpen(true))}
          className="border-3 border-red-400 hover:cursor-pointer  text-red-400 py-1 rounded m-1"
        >
          Delete Note
        </button>
      </div>
    </div>
  );
};

export default NoteSidebar;
