import axios from "axios";
import React, { useRef, useState } from "react";

const DeleteNoteModal = ({ getNotesList, noteList, closeMD, activeNote }) => {
  const modalRef = useRef();
  const selectedNote = noteList.find((note) => note.noteId === activeNote);

  const closeModal = (e) => {
    if (modalRef.current === e.target) {
      closeMD();
    }
  };

  // Delete note Request //

  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("access");

  const deleteNote = async () => {
    const res = await axios.delete(`${VITE_API_URL}/notes/${activeNote}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    getNotesList();
    closeMD();
  };

  return (
    // 1. Outer wrapper establishes the high stacking context
    <div
      onClick={closeModal}
      ref={modalRef}
      className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm flex items-center justify-center"
    >
      {/* 3. The actual modal content container */}
      <div className="relative z-[400] bg-white  p-6 rounded-lg flex flex-col gap-4 shadow-xl w-[50%] max-w-[35%]">
        <h2 className="text-xl text-black font-normal ">
          You sure to delete this Note?
        </h2>
        <h4 className="mb-2">{selectedNote.title}</h4>
        {/* Your modal forms or content go here */}

        {/* Example Close Button */}
        <div className="flex flex-row justify-center gap-4">
          <button
            onClick={deleteNote}
            className=" px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
          >
            Confirm
          </button>
          <button
            onClick={closeMD}
            className="px-4 py-2 bg-black/60 text-white rounded-md hover:bg-gray-800"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteNoteModal;
