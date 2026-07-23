import React, { useEffect, useState } from "react";
import { useGlobal } from "./globalVar";

const SideBarAlgorithm = ({}) => {
  const algorithmCategories = [
    {
      title: "Sorting Algorithms",
      algorithms: [
        "Bubble Sort",
        "Selection Sort",
        "Insertion Sort",
        // "Merge Sort",
        // "Quick Sort",
      ],
    },
    {
      title: "Searching Algorithms",
      algorithms: ["Linear Search", "Binary Search"],
    },
    {
      title: "Graph Algorithms",
      algorithms: [
        "Breadth First Search (BFS)",
        "Depth First Search (DFS)",
        "Dijkstra",
        // "A*",
        // "Topological Sort",
      ],
    },
    {
      title: "Tree Algorithms",
      algorithms: [
        "Preorder Traversal",
        // "Inorder Traversal",
        "Postorder Traversal",
        // "Binary Search Tree",
        // "AVL Tree",
      ],
    },
    // {
    //   title: "Sliding Window",
    //   algorithms: [
    //     "Maximum Sum Subarray",
    //     "Longest Substring Without Repeating",
    //     "Minimum Window Substring",
    //     "Sliding Window Maximum",
    //     "Longest Repeating Character Replacement",
    //   ],
    // },
    // {
    //   title: "Two Pointer",
    //   algorithms: [
    //     "Pair Sum",
    //     "Three Sum",
    //     "Four Sum",
    //     "Container With Most Water",
    //     "Trapping Rain Water",
    //   ],
    // },
  ];
  const {
    activeAlgorithm,
    setActiveSection,
    activeSection,
    animate,
    setAnimate,
    setActiveAlgorithm,
  } = useGlobal();
  useEffect(() => {
    setAnimate(false);
  }, [activeAlgorithm, activeSection]);
  return (
    <div className=" overflow-scroll  ml-4 w-[20%] scrollbar-none justify-center gap-5 flex flex-col ">
      {algorithmCategories.map((title, i) => (
        <div className="flex flex-col gap-3" key={i}>
          <p
            onClick={() => {
              setActiveAlgorithm(null);
              !(activeSection === title.title)
                ? setActiveSection(title.title)
                : setActiveSection(null);
            }}
            className={`text-lg w-fit px-2 whitespace-nowrap   ${activeSection === title.title ? "bg-yellow-200 rounded-md -rotate-1" : ""}`}
          >
            {title.title}
          </p>
          {activeSection === title.title &&
            title.algorithms.map((algos, index) => (
              <p
                onClick={() => {
                  setActiveAlgorithm(algos);
                }}
                className={` text-sm px-2 w-fit whitespace-pre-wrap ${activeAlgorithm === algos ? "bg-yellow-100 rounded-md -rotate-1" : ""}`}
                key={index}
              >
                {algos}
              </p>
            ))}
        </div>
      ))}
    </div>
  );
};

export default SideBarAlgorithm;
