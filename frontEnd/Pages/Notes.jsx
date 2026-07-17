import React, { useEffect, useState } from "react";
import NoteSidebar from "../components/NoteSidebar";
import NoteEditor from "../components/NoteEditor";
import CreateNoteModal from "../components/CreateNoteModal";
import DeleteNoteModal from "../components/DeleteNoteModal";
import axios from "axios";

const Notes = () => {
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("access");
  const [activeNote, setActiveNote] = useState();
  const [noteList, setNoteList] = useState([]);

  //Popup for create or delete note
  const [modalCreateOpen, setModalCreateOpen] = useState(false);
  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);

  //Create Note
  const createNote = async (e) => {
    const res = await axios.post(
      `${VITE_API_URL}/notes/createnote/`,
      {
        noteId: crypto.randomUUID(),
        title: titleInput,
        content: [
          {
            id: crypto.randomUUID(), // unique block id
            type: "paragraph",
            props: {
              backgroundColor: "default",
              textColor: "default",
              textAlignment: "left",
            },
            content: [],
            children: [],
          },
        ],
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );

    setModalCreateOpen(false);
  };
  // Fetching notes from the database
  const getNotesList = async () => {
    const response = await axios.get(`${VITE_API_URL}/notes/notelist/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNoteList(response.data);
  };

  useEffect(() => {
    getNotesList();
  }, [activeNote]);

  return (
    <div className="flex p-3 gap-3 flex-row h-[calc(100dvh-130px)]  rounded-2xl  w-full mt-2 ml-2">
      <NoteSidebar
        setModalDeleteOpen={setModalDeleteOpen}
        setModalCreateOpen={setModalCreateOpen}
        noteList={noteList}
        activeNote={activeNote}
        setActiveNote={setActiveNote}
        className="whitespace-nowrap min-w-50 flex flex-col"
      />
      {modalDeleteOpen && (
        <DeleteNoteModal
          activeNote={activeNote}
          noteList={noteList}
          getNotesList={getNotesList}
          closeMD={() => setModalDeleteOpen(false)}
        />
      )}
      {modalCreateOpen && (
        <CreateNoteModal
          getNotesList={getNotesList}
          closeCD={() => setModalCreateOpen(false)}
        />
      )}

      <NoteEditor
        activeNote={activeNote}
        setModalCreateOpen={setModalCreateOpen}
        noteList={noteList}
        title={"New Title"}
      />
    </div>
  );
};

export default Notes;
