import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import ComplexityRunBar from "./ComplexityRunBar";
import RoughTree from "./graphics/RoughTree";
import { useGlobal } from "./globalVar";
import axios from "axios";

const TreeUI = () => {
  const { value, activeAlgorithm, VITE_API_URL, setAnimate, animate } =
    useGlobal();

  const parentRef = useRef(null);
  const addSize = { width: 600, height: 300 };

  const [steps, setSteps] = useState([]);
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });
  //run algorithm
  const runAlgo = async () => {
    const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
    const res = await axios.post(`${VITE_API_URL}/algorithm/${algo}/`, {
      array: treeData,
    });

    setSteps(res.data.steps);
    setAnimate(true);
  };

  //Generate tree
  const treeGenerator = () => {
    const graph = {};
    const nodes = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const pLen = Math.floor(4 + (value / 100) * 21);

    // Generate unique nodes
    const parentSet = new Set();
    while (parentSet.size < pLen) {
      parentSet.add(Math.floor(Math.random() * 26));
    }
    const parentList = [...parentSet].map((i) => nodes[i]);
    //
    parentList.forEach((node) => {
      graph[node] = [];
    });

    for (let i = 1; i < parentList.length; i++) {
      const child = parentList[i];
      const parent = parentList[Math.floor(Math.random() * (value / 100) * i)];

      graph[parent].push(child);
    }

    return graph;
  };
  const [treeData, setTreeData] = useState(() => treeGenerator());
  useLayoutEffect(() => {
    if (!parentRef.current) return;

    requestAnimationFrame(() => {
      parentRef.current.scrollTop = parentRef?.current?.clientHeight / 3;
    });

    const updateSize = () => {
      setSize({
        width: parentRef.current.clientWidth,
        height: parentRef.current.clientHeight,
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(parentRef.current);

    return () => observer.disconnect();
  }, [activeAlgorithm]);

  useEffect(() => {
    setTreeData(treeGenerator());
    setSteps([]);
  }, [value, activeAlgorithm]);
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
    <div className="flex flex-col   ">
      <ComplexityRunBar runAlgo={runAlgo} />
      <div
        ref={parentRef}
        className="flex overflow-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/70  h-[calc(100dvh-250px)]   "
      >
        <RoughTree
          className={" scale-80 mt-100 -mr-150 "}
          tree={treeData}
          yArrow={0}
          xArrow={0}
          circleSize={25}
          steps={steps}
          directed={true}
          circleFill={"yellow"}
          width={size.width + addSize.width}
          height={size.height + addSize.height}
          fill="#000"
          yGap={60 + (size.height / 100) * 3}
          xGap={20 + (size.width / 100) * 10}
        />
      </div>
    </div>
  );
};

export default TreeUI;
