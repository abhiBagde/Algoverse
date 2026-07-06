import ReactRough, { Line } from "rough-react-wrapper";
import React from "react";

const RoughLine = () => {
  return (
    <ReactRough renderer={"svg"} width={20} height={400}>
      <Line
        x1={20}
        y1={-200}
        x2={20}
        y2={1000}
        stroke="black"
        strokeWidth={2}
      />
    </ReactRough>
  );
};

export default RoughLine;
