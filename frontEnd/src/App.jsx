import React from "react";
import Navbar from "../components/Navbar";
import { RoughRectangle } from "../components/RoughBox";

const App = () => {
  return (
    <div>
      <Navbar />
      <RoughRectangle x={80} y={100} width={400} height={200} />
    </div>
  );
};

export default App;
