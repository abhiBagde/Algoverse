import React, { useEffect } from "react";
import { useDS } from "./DSGlobal";
import axios from "axios";
import BoxRendering from "./BoxRendering";
import TreeRendering from "./TreeRendering";
import GraphRendering from "./GraphRendering";

const DsSection = () => {
  const {
    actveDS,
    setActiveDS,
    activeDsData,
    setActiveDsData,
    activeDSSection,
    setActiveDSSection,
    VITE_API_URL,
  } = useDS();
  const boxStructures = [
    "Array",
    "Doubly Linked List",
    "Singly Linked List",
    "Stack",
    "Queue",
    "Hash Table",
  ];

  const treeStructures = ["Binary Search Tree", "AVL Tree", "Heap", "Trie"];

  const graphStructures = [
    "Undirected Graph",
    "Weighted Graph",
    "Disjoint Set Union",
  ];

  const getDsData = async () => {
    const ds = !actveDS ? null : actveDS.replaceAll(" ", "").toLowerCase();
    const res = await axios.get(`${VITE_API_URL}/datastructure/${ds}`);
    setActiveDsData(res.data);
  };

  useEffect(() => {
    if (!actveDS) return;
    getDsData();
    if (activeDSSection === null) {
      setActiveDS(null);
    }
  }, [actveDS]);

  const data = activeDsData || {};
  const advantages = Array.isArray(data.advantages) ? data.advantages : [];
  const disadvantages = Array.isArray(data.disadvantages)
    ? data.disadvantages
    : [];
  const timeComplexity = data.timeComplexity || {};
  const complexityEntries = Object.entries(timeComplexity);

  if (!actveDS) {
    return (
      <div className="flex-1 border-2 border-dashed rounded-2xl text-xl p-6 text-black/70 flex items-center justify-center">
        Select a data structure to view its details.
      </div>
    );
  }

  return (
    <div className="flex flex-row w-full  gap-4">
      <div className="flex flex-col w-[65%] h-full  transition-normal duration-500  border-dashed rounded-2xl border-black/40 ">
        <div className="flex-1 flex flex-col gap-4 overflow-scroll scrollbar-none">
          <p className="text-left text-xl bg-yellow-200 rounded-md -rotate-1 w-fit px-2  ">
            {data.name || actveDS}
          </p>

          <p className="text-left text-md font-light">
            {data.explanation || "No explanation available."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="border rounded-xl p-4">
              <p className=" underline  text-lg mb-2">Advantages</p>
              <ul className="list-disc pl-5 text-sm">
                {advantages.length > 0 ? (
                  advantages.map((item, i) => <li key={i}>{item}</li>)
                ) : (
                  <li>None listed.</li>
                )}
              </ul>
            </div>

            <div className="border rounded-xl p-4">
              <p className="underline  text-lg mb-2">Disadvantages</p>
              <ul className="list-disc pl-5 text-sm">
                {disadvantages.length > 0 ? (
                  disadvantages.map((item, i) => <li key={i}>{item}</li>)
                ) : (
                  <li>None listed.</li>
                )}
              </ul>
            </div>
          </div>

          <div className="border rounded-xl p-4">
            <p className=" underline  text-lg mb-2">Time Complexity</p>
            {complexityEntries.length > 0 ? (
              <ul className="list-disc pl-5 text-sm">
                {complexityEntries.map(([key, value]) => (
                  <li key={key}>
                    <span className="capitalize">{key.replace(/_/g, " ")}</span>
                    : {value}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm">No time complexity details available.</p>
            )}
          </div>

          <div className="border rounded-xl p-4">
            <p className=" underline  text-lg mb-2">Space Complexity</p>
            <p className="text-sm">{data.spaceComplexity || "Not specified"}</p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="underline  text-lg mb-2">Implementation</p>
            <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-3 rounded-md">
              {data.implementation || "No implementation example available."}
            </pre>
          </div>
        </div>
      </div>
      {actveDS ? (
        <div className=" w-[35%]  my-auto border-2 p-6 py-6 gap-2 border-dashed rounded-2xl flex flex-col overflow-scroll scrollbar-none">
          {boxStructures.includes(actveDS) ? <BoxRendering /> : <></>}
          {treeStructures.includes(actveDS) ? <TreeRendering /> : <></>}
          {graphStructures.includes(actveDS) ? <GraphRendering /> : <></>}
        </div>
      ) : (
        <p>Loading Algorithm..</p>
      )}
    </div>
  );
};

export default DsSection;
