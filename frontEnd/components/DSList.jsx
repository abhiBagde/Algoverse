import React, { useEffect, useState } from "react";
import { useGlobal } from "./globalVar";
import { useDS } from "./DSGlobal";

const SideBarAlgorithm = ({}) => {
  const dataStructureCategories = [
    {
      title: "Linear DS",
      dataStructures: [
        "Array",
        "Singly Linked List",
        "Doubly Linked List",
        "Stack",
        "Queue",
      ],
    },

    {
      title: "Trees",
      dataStructures: ["Binary Search Tree", "AVL Tree", "Heap", "Trie"],
    },

    {
      title: "Graphs",
      dataStructures: [
        "Undirected Graph",
        "Weighted Graph",
        "Disjoint Set Union",
      ],
    },

    {
      title: "Hashing",
      dataStructures: ["Hash Table"],
    },
  ];
  const { actveDS, setActiveDS, activeDSSection, setActiveDSSection } = useDS();
  return (
    <div className="overflow-scroll ml-4 w-[20%] scrollbar-none justify-center gap-5 flex flex-col ">
      {dataStructureCategories.map((title, i) => (
        <div className="flex flex-col gap-3" key={i}>
          <p
            onClick={() => {
              setActiveDS(null);
              !(activeDSSection === title)
                ? setActiveDSSection(title)
                : setActiveDSSection(null);
            }}
            className={`text-lg w-fit px-2 whitespace-nowrap ${activeDSSection === title ? "bg-yellow-200 rounded-md -rotate-1" : ""} `}
          >
            {title.title}
          </p>
          {activeDSSection === title &&
            title.dataStructures.map((Ds, index) => (
              <p
                onClick={() => {
                  setActiveDS(Ds);
                }}
                className={` text-sm px-2 w-fit whitespace-pre-wrap ${actveDS === Ds ? "bg-yellow-100 rounded-md -rotate-1" : ""}`}
                key={index}
              >
                {Ds}
              </p>
            ))}
        </div>
      ))}
    </div>
  );
};

export default SideBarAlgorithm;
