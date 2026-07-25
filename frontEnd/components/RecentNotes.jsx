import axios from "axios";
import React, { useContext, useEffect, useMemo, useState } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";

const RecentNotes = ({ className }) => {
  const { VITE_API_URL, isLoggedIn, loading } = useContext(AuthContext);
  const [noteList, setNoteList] = useState([]);

  // Fetching notes from the database
  const getNotesList = async () => {
    const token = localStorage.getItem("access");
    const response = await axios.get(`${VITE_API_URL}/notes/notelist/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNoteList(response.data);
  };
  useEffect(() => {
    if (isLoggedIn) {
      getNotesList();
    }
  }, [isLoggedIn]);
  if (loading) {
    return <div className={className}>Loading...</div>;
  }
  if (!isLoggedIn) {
    return (
      <div className={`${className} `}>
        Recent Notes:<br></br>
        <p className=" text-xl ">
          <Link to={"/auth/register"} className=" underline ">
            Sign in
          </Link>{" "}
          to access notes
        </p>
      </div>
    );
  }

  return (
    <div className={`${className} gap-3 ${noteList?.length === 0 ? "" : ""} `}>
      <p className="self-start">
        Recent Notes:<br></br>
      </p>
      <div className=" overflow-scroll scrollbar-none">
        {noteList?.length === 0 ? (
          <div className="text-lg my-auto overflow-scroll justify-center items-center scrollbar-none  blur-none text-center  ">
            <Link
              to={"/notes"}
              className="hover:bg-yellow-200 hover:p-2 rounded-md"
            >
              Start writing Notes...
            </Link>
          </div>
        ) : (
          noteList.map((note) => {
            return (
              <>
                <p
                  key={note.noteId}
                  className=" px-2 text-start  hover:bg-yellow-200 hover: rounded-md hover:cursor-pointer w-fit  text-lg"
                >
                  <Link to={"/notes"}>{note.title}...</Link>
                </p>
              </>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentNotes;
