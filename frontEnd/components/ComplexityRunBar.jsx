import React from "react";
import RoughSlider from "./graphics/RoughSlider";
import RunButton from "./graphics/RunButton";
import { useGlobal } from "./globalVar";

const ComplexityRunBar = ({ runAlgo }) => {
  const {
    setSpeed,
    activeSection,
    speed,
    animate,
    activeAlgorithm,
    value,
    setValue,
  } = useGlobal();
  const RunButtonAlgorithms = [
    "Bubble Sort",
    "Selection Sort",
    "Depth First Search (DFS)",
    "Insertion Sort",
    "Preorder Traversal",
    "Inorder Traversal",
    "Postorder Traversal",
  ];
  return (
    <div
      className={`relative   z-20 flex ${animate ? "pointer-events-none " : ""}flex flex-row pt-1 justify-between w-full items-center`}
    >
      <p className="text-lg "> Complexity</p>{" "}
      <RoughSlider className={" h-13 w-58"} hoverProp={``} />
      {RunButtonAlgorithms.includes(activeAlgorithm) ? (
        <RunButton
          hheight={30}
          wwidth={55}
          text={"Run"}
          color={"#A5F3FC"}
          onClick={() => runAlgo()}
          className={"-top-1   items-center hover:cursor-pointer"}
        />
      ) : (
        ""
      )}
      <button
        onClick={() => {
          speed == 1000 ? setSpeed(100) : setSpeed(speed + 100);
          console.log(speed);
        }}
        className=" hover:cursor-pointer whitespace-nowrap text-md border-2 -ml-2 rounded py-0.5 border-dashed hover:bg-red-200 bg-red-100 px-2 "
      >
        Speed {speed / 100}X
      </button>
    </div>
  );
};
export default ComplexityRunBar;
