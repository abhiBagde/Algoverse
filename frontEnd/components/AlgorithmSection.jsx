import React, { use, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import rough from "roughjs";
import { RoughSVG } from "roughjs/bin/svg";
import RoughBBox from "./graphics/RoughBBox";
import { RoughCanvas } from "roughjs/bin/canvas";
import RoughBox from "./graphics/RoughBoxE";
import RoughSlider from "./graphics/RoughSlider";
import RunButton from "./graphics/RunButton";
import LabelBox from "./graphics/LabelBox";
import SortingUI from "./SortingUI";
import SearchUI from "./SearchUI";
import ComplexityRunBar from "./ComplexityRunBar";
import GlobalContext, { useGlobal } from "./globalVar";
import GraphUI from "./GraphUI";
const AlgorithmSection = () => {
  const {
    activeAlgorithm,
    array,
    setArray,
    activeAlgorithmData,
    setActiveAlgorithmData,
    setValue,
    activeSection,
    value,
  } = useGlobal();
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  const [runTime, setRunTime] = useState(null);
  const [loading, setLoading] = useState(true);

  const currAlgoSection = {
    "Sorting Algorithms": <SortingUI />,
    "Searching Algorithms": <SearchUI />,
    "Graph Algorithms": <GraphUI />,
    "Tree Algorithms": <TreeUI />,
  };

  //Get Contents for Selected algorithm
  const getAlgorithm = async () => {
    const algo = !activeAlgorithm
      ? null
      : activeAlgorithm.replaceAll(" ", "").toLowerCase();
    console.log(`${VITE_API_URL}algorithm/${algo}`);
    const res = await axios.get(`${VITE_API_URL}algorithm/${algo}`);
    setActiveAlgorithmData(res.data);
  };

  //Run Algorithm

  useEffect(() => {
    if (!activeAlgorithm) return;
    getAlgorithm();
    activeSection === null ? setActiveAlgorithm(null) : "";
  }, [activeAlgorithm]);

  return (
    <>
      {activeAlgorithm === null ? (
        <p className="text-3xl border-2 w-full h-full  text-black/70 flex border-dashed border-black/70 justify-center items-center relative rounded-2xl text-center">
          Select a algorithm to work on...
        </p>
      ) : (
        <div className="flex flex-row w-full  gap-2">
          <div className="flex flex-col w-[65%] h-full  transition-normal duration-500  border-dashed rounded-2xl border-black/40 ">
            {console.log(activeSection)}
            {activeSection.title === "Sorting Algorithms" ? (
              <SortingUI />
            ) : (
              "jia"
            )}
            {activeSection.title === "Searching Algorithms" ? (
              <SearchUI />
            ) : (
              "jia"
            )}
            {activeSection === "Graph Algorithms" ? <GraphUI /> : "jia"}

            {activeAlgorithmData ? (
              <div className="flex flex-col pt-1 gap-.5  ">
                <div className="flex  text-md flex-row justify-between pr-22 ">
                  <div>
                    <p className="text-sm text-black/70">Best Case </p>
                    <p>Time Complexity :{activeAlgorithmData.bestTime}</p>
                    <p>
                      Space Complexity :
                      {activeAlgorithmData.bestSpaceComplexity}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-black/70">Worst Case </p>
                    <p>Time Complexity : {activeAlgorithmData.worstTime}</p>
                    <p>
                      Space Complexity :
                      {activeAlgorithmData.worstSpaceComplexity}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p>...</p>
            )}
          </div>

          {activeAlgorithmData || !activeAlgorithm ? (
            <div className=" w-[35%] border-2 px-6 py-6 gap-2 border-dashed rounded-2xl flex flex-col overflow-scroll scrollbar-none">
              <p className="text-center text-xl ">{activeAlgorithmData.name}</p>
              <p className="text-center text-md font-light ">
                {activeAlgorithmData.explanation}
              </p>
              <p className="text-center text-xl font-light pt-3">Working</p>
              <div className="text-left text-md font-light ">
                {activeAlgorithmData.stepByStep.map((step, i) => (
                  <p key={i}>{step}</p>
                ))}
              </div>
              <p className="text-center text-lg font-light pt-3">
                Complexity Explained :
              </p>
              <p className="text-center text-md  font-light">
                {activeAlgorithmData.explanation}
              </p>
            </div>
          ) : (
            <p>Loading Algorithm..</p>
          )}
        </div>
      )}
    </>
  );
};

export default AlgorithmSection;
