import React from "react";
import { useDS } from "./DSGlobal";
import RoughCircle from "./graphics/RoughCircle";
import RoughLine from "./graphics/RoughLine";
import RoughTree from "../components/graphics/RoughTreeImg";
const TreeRendering = () => {
  const { actveDS } = useDS();

  if (actveDS == "Binary Search Tree") {
    const tree = {
      A: ["B", "C"],
      B: ["D", "E"],
      C: ["F", "G"],
      D: [],
      E: [],
      F: [],
    };
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughTree
          className={"pl-3 scale-80"}
          tree={tree}
          circleFill={"yellow"}
          width={400}
          yArrow={-15}
          height={250}
          circleSize={30}
          fill="#000"
          yGap={70}
          xGap={150}
        />
      </div>
    );
  }
  if (actveDS == "Heap") {
    const tree = {
      10: ["15", "30"],
      15: ["40", "50"],
      30: ["100", "4O"],
      40: [],
      50: [],
      100: [],
      40: [],
    };
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughTree
          className={"pl-3 scale-80"}
          tree={tree}
          circleFill={"yellow"}
          width={400}
          yArrow={-15}
          height={250}
          fill="#000"
          yGap={70}
          circleSize={30}
          xGap={150}
        />
      </div>
    );
  }
  if (actveDS == "Trie") {
    const tree = {
      ROOT: ["A", "B"],

      A: ["AP"],
      AP: ["APP", "APE"],

      APP: ["APPL"],
      APPL: ["APPLE"],
      APPLE: [],

      APE: [],

      B: ["BA"],
      BA: ["BAT", "BAL"],

      BAT: [],

      BAL: ["BALL"],
      BALL: [],
    };
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughTree
          className={"pl-3 -my-15 scale-65"}
          tree={tree}
          yArrow={-25}
          circleSize={50}
          circleFill={"yellow"}
          width={400}
          height={420}
          fill="#000"
          yGap={70}
          xGap={250}
        />
      </div>
    );
  }
  if (actveDS == "AVL Tree") {
    const tree = {
      50: ["30", "70"],
      30: ["20", "40"],
      70: ["60", "80"],
      20: ["10", "25"],
      40: [],
      60: ["65"],
      80: [],
      10: [],
      25: [],
      65: [],
    };
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <RoughTree
          className={"pl-10 pt-10 -my-30 scale-60"}
          tree={tree}
          yArrow={-25}
          circleSize={50}
          circleFill={"yellow"}
          width={500}
          height={420}
          fill="#000"
          yGap={80}
          xGap={250}
        />
      </div>
    );
  }

  return <div></div>;
};

export default TreeRendering;
