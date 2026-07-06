import "@blocknote/core/fonts/inter.css";
import { BlockNoteView } from "@blocknote/mantine";
import { BlockNoteEditor } from "@blocknote/core";
import "@blocknote/mantine/style.css";
import "./blocknote.css";
import { useCreateBlockNote } from "@blocknote/react";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import debounce from "lodash.debounce";

export default function App({
  title,
  activeNote,
  noteList,
  setModalCreateOpen,
  setNoteList,
}) {
  const [initialContent, setInitialContent] = useState(null);

  // Saving Note
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("access");
  console;

  const debouncedSave = useMemo(
    () =>
      debounce(async (jsonBlocks) => {
        console.log(jsonBlocks);
        await axios.put(
          `${VITE_API_URL}/notes/${activeNote}/`,
          {
            content: jsonBlocks,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }, 1000),
    [activeNote],
  );

  // search for active note in notelist and display it
  useEffect(() => {
    if (activeNote) {
      const note = noteList.find((note) => note.noteId === activeNote);

      if (!note) return;

      setInitialContent(note.content);
    }
  }, [activeNote, noteList]);
  const editor = useMemo(() => {
    if (initialContent === null) {
      return undefined;
    }
    return BlockNoteEditor.create({ initialContent });
  }, [initialContent]);

  if (editor === undefined) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] grow  rounded-lg bg-gray-50 border-2 border-dashed border-gray-200 mx-1">
        {" "}
        <p className="text-black/90 text-2xl font-medium mb-4">
          Start Writing a new note
        </p>
        <button
          onClick={() => setModalCreateOpen(true)}
          className="bg-white border-1 border-dashed text-sm hover:bg-gray-100 text-black  font-sm px-6 py-2.5 rounded-md shadow-sm transition-colors"
        >
          Create a new note
        </button>
      </div>
    );
  }
  ///////////////
  return (
    <div className="grow h-full overflow-x-hidden scrollbar-none scrollbar-auto pl-2">
      <BlockNoteView
        editor={editor}
        onChange={() => {
          debouncedSave(editor.document);
        }}
      />
    </div>
  );
}
