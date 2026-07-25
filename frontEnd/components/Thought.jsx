import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";

const VITE_URL = import.meta.env.VITE_API_URL;
const Thought = ({ className }) => {
  const programmingThoughts = [
    "Every bug solved strengthens your reasoning. Progress in programming comes from consistent debugging, careful observation, and refusing to stop when the solution feels just beyond reach.",

    "Algorithms reward patience over speed. Understanding why an approach works creates stronger intuition than memorizing solutions, enabling you to solve unfamiliar problems with confidence.",

    "Write code for the next developer, even if that developer is future you. Readability, simplicity, and meaningful names outlast clever tricks every single time.",

    "Data structures are not academic exercises. They represent trade-offs between memory, speed, and simplicity. Choosing the right one often matters more than writing complex algorithms.",

    "Every failed submission teaches something valuable. Analyze mistakes objectively, improve one weakness, and move forward. Consistent refinement beats chasing perfection from the beginning.",

    "Interviews rarely reward memorized answers. They reward clear thinking, communication, and the ability to reason through unfamiliar problems while remaining calm under pressure.",

    "Complex systems are built from simple components combined thoughtfully. Master arrays, linked lists, trees, graphs, and hashing before pursuing advanced optimization techniques.",

    "Programming is less about typing code and more about building accurate mental models. Strong abstraction skills allow you to solve difficult problems with elegant solutions.",

    "Performance optimization should follow correctness. A fast incorrect algorithm remains useless, while a correct implementation can always be profiled, measured, and systematically improved later.",

    "The best programmers stay curious. They question assumptions, experiment often, read documentation carefully, and treat every challenging problem as an opportunity to expand their understanding.",
  ];
  const { authUser } = useContext(AuthContext);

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
      {
        programmingThoughts[
          Math.floor(Math.random() * programmingThoughts.length)
        ]
      }
    </p>
  );
};
export default Thought;
