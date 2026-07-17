import React, { useRef, useState } from "react";
import axios from "axios";

const CreateNoteModal = ({ closeCD, getNotesList }) => {
  const modalRef = useRef();
  const [titleInput, setTitleInput] = useState("");
  //Creating New Note

  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("access");
  const createNote = async (e) => {
    const res = await axios.post(
      `${VITE_API_URL}/notes/createnote/`,
      {
        noteId: crypto.randomUUID(),
        title: titleInput,
        content: [
          {
            id: crypto.randomUUID(), // or "block-1"
            type: "paragraph",
            props: {
              backgroundColor: "default",
              textColor: "default",
              textAlignment: "left",
            },
            content: [
              {
                type: "text",
                text: "",
                styles: {},
              },
            ],
            children: [],
          },
        ],
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    getNotesList();
    closeCD();
  };

  const closeModal = (e) => {
    if (modalRef.current === e.target) {
      closeCD();
    }
  };

  return (
    // 1. Outer wrapper establishes the high stacking context
    <div
      ref={modalRef}
      onClick={closeModal}
      className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm flex items-center justify-center"
    >
      {/* 2. The backdrop overlay (uses bg-black/40 instead of opacity to prevent child transparency) */}

      {/* 3. The actual modal content container */}
      <div className="relative z-[300]  transition-opacity duration-initial ease-in-out   bg-white p-6 rounded-lg flex flex-col gap-4 shadow-xl w-[50%] max-w-[35%]">
        <h2 className="text-xl text-black font-normal ">Create a New Note:</h2>

        {/* Your modal forms or content go here */}
        <div className="flex flex-row align-middle justify-center gap-2">
          <input
            type="text"
            placeholder="Enter a Title"
            onChange={(e) => setTitleInput(e.target.value)}
            className="border w-full text-black border-gray-300 rounded-md text-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Example Close Button */}
        <div className="flex flex-row justify-center gap-4">
          <button
            onClick={(e) => createNote(e)}
            className=" px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
          >
            Create
          </button>
          <button
            onClick={closeCD}
            className="px-4 py-2 bg-black/60 text-white rounded-md hover:bg-gray-800"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateNoteModal;
