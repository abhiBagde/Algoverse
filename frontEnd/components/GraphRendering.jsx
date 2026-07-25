import React from "react";
import { useDS } from "./DSGlobal";
import RoughGraph from "../components/graphics/RoughGraph";
import RoughTree from "../components/graphics/RoughTreeImg";
const GraphRendering = () => {
  const { actveDS } = useDS();
  if (actveDS == "Disjoint Set Union") {
    const tree = {
      1: ["2", "3"],
      2: ["4"],
      3: ["5", "6"],
      4: [],
      5: [],
      6: [],
    };

    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughTree
          className={" pt-14 pr-7 -my-30 scale-60"}
          tree={tree}
          yArrow={-25}
          circleSize={50}
          circleFill={"yellow"}
          width={420}
          height={320}
          fill="#000"
          yGap={80}
          xGap={250}
        />
      </div>
    );
  }

  if (actveDS == "Weighted Graph") {
    const graph = {
      A: [
        { node: "B", weight: 4 },
        { node: "C", weight: 2 },
      ],

      B: [{ node: "D", weight: 5 }],

      C: [{ node: "D", weight: 1 }],

      D: [],
    };

    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughGraph
          className={"  -my-30 scale-60"}
          graph={graph}
          yArrow={1}
          xArrow={-25}
          circleSize={50}
          circleFill={"yellow"}
          width={450}
          height={400}
          fill="#000"
          yGap={130}
          xGap={40}
        />
      </div>
    );
  }
  if (actveDS == "Undirected Graph") {
    const graph = {
      A: [
        { node: "B", weight: "" },
        { node: "C", weight: "" },
      ],

      B: [
        { node: "A", weight: "" },
        { node: "D", weight: "" },
        { node: "E", weight: "" },
      ],

      C: [
        { node: "A", weight: "" },
        { node: "E", weight: "" },
      ],

      D: [
        { node: "B", weight: "" },
        { node: "F", weight: "" },
      ],

      E: [
        { node: "B", weight: "" },
        { node: "C", weight: "" },
        { node: "F", weight: "" },
      ],

      F: [
        { node: "D", weight: "" },
        { node: "E", weight: "" },
      ],
    };
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughGraph
          className={"pb-5 pt-5 -my-30 scale-60"}
          graph={graph}
          yArrow={-25}
          circleSize={50}
          directed={false}
          circleFill={"yellow"}
          width={400}
          height={300}
          fill="#000"
          yGap={100}
          xGap={100}
        />
      </div>
    );
  }
  return <div></div>;
};

export default GraphRendering;
