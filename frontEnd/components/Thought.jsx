import { useEffect, useState } from "react";

const VITE_URL = import.meta.env.VITE_API_URL;

const Thought = ({ className }) => {
  const [thought, setThought] = useState("");
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    async function fetchThought() {
      try
      {
        const response = await fetch(`${VITE_URL}/api/gentext/`);
        const data = await response.json();
        setThought(data.content);
      } catch (error)
      {
        console.error(error);
      } finally
      {
        setLoading(false)
      }
    }

    fetchThought();
  }, []);
  if (loading) return <p>Loading...</p>;
  return <p  className={` ${className} leading-loose whitespace-normal text-lg`}>{thought}</p>;
}
export default Thought;