import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Graph from "../components/graphics/Graph";
import { useGlobal } from "./globalVar";
import ComplexityRunBar from "./ComplexityRunBar";
import RoughGraphBFS from "./graphics/RoughGraphBFS";
import RunButton from "./graphics/RunButton";
import axios from "axios";
const GraphUI = () => {
  const { activeAlgorithm, VITE_API_URL, animate, setAnimate, value } =
    useGlobal();
  const [graph, setGraph] = useState({});
  const parentRef = useRef(null);
  const [startNode, setStartNode] = useState("");
  const [goalNode, setGoalNode] = useState("");
  const [steps, setSteps] = useState([]);
  const addSize = { width: 220, height: 400 };
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });
  const genGraphData = () => {
    const graph = {};
    const nodes = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const pLength = Math.floor(4 + (value / 100) * 21);

    // Generate unique nodes
    const parentSet = new Set();
    while (parentSet.size < pLength) {
      parentSet.add(Math.floor(Math.random() * 26));
    }

    const parentList = [...parentSet].map((i) => nodes[i]);

    parentList.forEach((node) => {
      graph[node] = [];
    });

    //------------------------------------
    // 1. Spanning Tree (connectivity)
    //------------------------------------
    for (let i = 1; i < parentList.length; i++) {
      const child = parentList[i];
      const parent = parentList[Math.floor(Math.random() * i)];

      graph[parent].push({
        node: child,
        weight: 1 + Math.floor(Math.random() * 15),
      });
    }

    //------------------------------------
    // 2. Extra edges
    //------------------------------------
    const extraEdges = Math.floor(parentList.length * 0.5);

    let added = 0;

    while (added < extraEdges) {
      const from = parentList[Math.floor(Math.random() * parentList.length)];

      const to = parentList[Math.floor(Math.random() * parentList.length)];

      if (from === to) continue;

      if (graph[from].some((edge) => edge.node === to)) continue;

      graph[from].push({
        node: to,
        weight: 1 + Math.floor(Math.random() * 15),
      });

      added++;
    }

    return graph;
  };
  useLayoutEffect(() => {
    if (!parentRef.current) return;
    console.log({
      clientWidth: parentRef.current.clientWidth,
      scrollWidth: parentRef.current.scrollWidth,
      clientHeight: parentRef.current.clientHeight,
      scrollHeight: parentRef.current.scrollHeight,
    });
    requestAnimationFrame(() => {
      parentRef.current.scrollTop = parentRef?.current?.clientHeight / 2;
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
  if (activeAlgorithm == "Depth First Search (DFS)") {
    //Generate Graph Data

    // Run Algorithm
    const runAlgo = async () => {
      const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
      const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
        array: graph,
        startNode: startNode,
        goalNode: goalNode,
      });
      console.log("response :", res.data.steps);
      setSteps(res.data.steps);
      setAnimate(true);
    };

    useEffect(() => {
      //
      setGraph(genGraphData());
      setSteps([]);
    }, [value]);

    console.log("Graph :", graph);
    return (
      <div className="flex flex-col  h-full">
        <ComplexityRunBar runAlgo={runAlgo} />

        <div
          ref={parentRef}
          className="flex  overflow-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/70  h-[calc(100dvh-250px)]   "
        >
          <RoughGraphBFS
            className={" scale-80 -mx-10 "}
            graph={graph}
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
            xGap={60 + (size.width / 100) * 10}
          />
        </div>
      </div>
    );
  }
  if (activeAlgorithm == "A*") {
    // Run Algorithm
    const runAlgoD = async () => {
      const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
      const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
        array: graph,
        startNode: startNode,
        goalNode: goalNode,
      });
      console.log("response :", res.data.steps);
      setSteps(res.data.steps);
      setAnimate(true);
    };

    useEffect(() => {
      //
      setGraph(genGraphData());
      setSteps([]);
    }, [value]);

    // console.log("Graph :", graph);
    return (
      <div className="flex flex-col h-full">
        <ComplexityRunBar runAlgo={runAlgoD} />
        <form
          className={`flex gap-2 flex-row align-middle items-center ${animate ? "pointer-events-none " : ""}`}
        >
          <input
            type="text"
            className={"flex items-center align-middle justify-center"}
            required
            onChange={(e) => setStartNode(e.target.value)}
            placeholder="Start [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
          />
          <input
            type="text"
            required
            className={"flex items-center align-middle justify-center"}
            onChange={(e) => setGoalNode(e.target.value)}
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            placeholder="Goal  [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
          />

          <RunButton
            text={"Search"}
            hheight={30}
            wwidth={75}
            color={"#A5F3FC"}
            onClick={(e) => runAlgoD(e)}
            className={`-top-1  items-center hover:cursor-pointer `}
          />
        </form>
        <div
          ref={parentRef}
          className="flex overflow-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/70  h-[calc(100dvh-290px)]   "
        >
          {/* {console.log(size.width, size.height)} */}
          <RoughGraphBFS
            className={" scale-80 -mx-10 "}
            graph={graph}
            yArrow={0}
            xArrow={-14}
            circleSize={25}
            steps={steps}
            directed={true}
            circleFill={"yellow"}
            width={size.width + addSize.width}
            height={size.height + addSize.height}
            fill="#000"
            yGap={60 + (size.height / 100) * 3}
            xGap={60 + (size.width / 100) * 10}
          />
        </div>
      </div>
    );
  }
  if (activeAlgorithm == "Dijkstra") {
    // Run Algorithm
    const runAlgoD = async () => {
      const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
      const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
        array: graph,
        startNode: startNode,
        goalNode: goalNode,
      });
      console.log("response :", res.data.steps);
      setSteps(res.data.steps);
      setAnimate(true);
    };

    useEffect(() => {
      //
      setGraph(genGraphData());
      setSteps([]);
    }, [value]);

    // console.log("Graph :", graph);
    return (
      <div className="flex flex-col h-full">
        <ComplexityRunBar runAlgo={runAlgoD} />
        <form
          className={`flex gap-2 flex-row align-middle items-center ${animate ? "pointer-events-none " : ""}`}
        >
          <input
            type="text"
            className={"flex items-center align-middle justify-center"}
            required
            onChange={(e) => setStartNode(e.target.value)}
            placeholder="Start [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
          />
          <input
            type="text"
            required
            className={"flex items-center align-middle justify-center"}
            onChange={(e) => setGoalNode(e.target.value)}
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            placeholder="Goal  [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
          />

          <RunButton
            text={"Search"}
            hheight={30}
            wwidth={75}
            color={"#A5F3FC"}
            onClick={(e) => runAlgoD(e)}
            className={`-top-1  items-center hover:cursor-pointer `}
          />
        </form>
        <div
          ref={parentRef}
          className="flex overflow-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/70  h-[calc(100dvh-290px)]   "
        >
          {/* {console.log(size.width, size.height)} */}
          <RoughGraphBFS
            className={" scale-80 -mx-10 "}
            graph={graph}
            yArrow={0}
            xArrow={-14}
            circleSize={25}
            steps={steps}
            directed={true}
            circleFill={"yellow"}
            width={size.width + addSize.width}
            height={size.height + addSize.height}
            fill="#000"
            yGap={60 + (size.height / 100) * 3}
            xGap={60 + (size.width / 100) * 10}
          />
        </div>
      </div>
    );
  }
  if (activeAlgorithm == "Breadth First Search (BFS)") {
    // Run Algorithm
    const runAlgoBFS = async () => {
      const algo = activeAlgorithm.replaceAll(" ", "").toLowerCase();
      const res = await axios.post(`${VITE_API_URL}algorithm/${algo}/`, {
        array: graph,
        startNode: startNode,
        goalNode: goalNode,
      });
      console.log("response :", res.data.steps);
      setSteps(res.data.steps);
      setAnimate(true);
    };

    useEffect(() => {
      //
      setGraph(genGraphData());
      setSteps([]);
    }, [value]);

    console.log("Graph :", graph);
    return (
      <div className="flex flex-col h-full">
        <ComplexityRunBar runAlgo={runAlgoBFS} />

        <form
          className={`flex gap-2 flex-row align-middle items-center ${animate ? "pointer-events-none " : ""}`}
        >
          <input
            type="text"
            className={"flex items-center align-middle justify-center"}
            required
            onChange={(e) => setStartNode(e.target.value)}
            placeholder="Start Node [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
          />
          <input
            type="text"
            required
            className={"flex items-center align-middle justify-center"}
            onChange={(e) => setGoalNode(e.target.value)}
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
              ];

              if (!/^[A-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            placeholder="Search node  [UpperCase]"
            className="border-2 w-full  text-center border-black/60 border-dashed rounded-sm h-7.5 "
          />

          <RunButton
            text={"Search"}
            hheight={30}
            wwidth={75}
            color={"#A5F3FC"}
            onClick={(e) => runAlgoBFS(e)}
            className={`-top-1  items-center hover:cursor-pointer `}
          />
        </form>
        <div
          ref={parentRef}
          className="flex overflow-scroll scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/70  h-[calc(100dvh-290px)]   "
        >
          {console.log(size.width, size.height)}
          <RoughGraphBFS
            className={" scale-80 -mx-10 "}
            graph={graph}
            yArrow={0}
            xArrow={0}
            circleSize={25}
            steps={steps}
            directed={true}
            circleFill={"yellow"}
            width={size.width + addSize.width}
            height={size.height + addSize.height}
            fill="#000"
            yGap={60 + (size.height / 100) * 6}
            xGap={60 + (size.width / 100) * 10}
          />
        </div>
      </div>
    );
  }

  return <div></div>;
};

export default GraphUI;
