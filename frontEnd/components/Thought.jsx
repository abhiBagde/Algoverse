import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";

const VITE_URL = import.meta.env.VITE_API_URL;
const Thought = ({ className }) => {
  const { authUser } = useContext(AuthContext);

  const [thought, setThought] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchThought() {
      try {
        const response = await fetch(`${VITE_URL}/api/gentext/`);
        const data = await response.json();
        setThought(data.content);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchThought();
  }, []);
  if (loading) return <p>Loading...</p>;
  return (
    <p className={` ${className} leading-loose whitespace-normal text-lg`}>
      {authUser ? (
        <span>
          Hello {authUser.username},<br></br>
        </span>
      ) : (
        <span>
          Welcome Coder,<br></br>
        </span>
      )}
      {thought}
    </p>
  );
};
export default Thought;
