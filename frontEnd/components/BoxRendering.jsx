import React, { act, useState, useEffect } from "react";
import { useDS } from "./DSGlobal";
import RoughSquareDS from "../components/graphics/RoughSquareDS";
const BoxRendering = () => {
  //Generating array
  const [sampleArray, setSampleArray] = useState([]);
  const generateArray = () => {
    const array = Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 50) + 1,
    );
    setSampleArray(array);
    return;
  };

  useEffect(() => {
    generateArray();
  }, []);
  const { actveDS } = useDS();
  if (actveDS == "Array") {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <div className="flex flex-wrap justify-center flex-row gap-">
          {sampleArray.map((item) => (
            <div className="" key={item}>
              <RoughSquareDS
                fill={"#FFF566"}
                className={" flex flex-row items-center justify-center"}
                height={30}
                width={30}
                text={item}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (actveDS == "Stack") {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <div className="flex flex-wrap justify-center flex-col gap-">
          {sampleArray.map((item, index) => (
            <div className="" key={item}>
              <RoughSquareDS
                fill={"#FFF566"}
                className={" flex flex-row items-center justify-center"}
                height={30}
                width={30}
                text={item}
              />
              {/* Pop Label */}
              {index === 5 && (
                <div className="relative left-11 -top-9 -mb-6">
                  <span>←</span>
                  <span className="text-red-600 font-medium">Pop</span>
                </div>
              )}
              {index === 0 && (
                <div className="relative left-11 -top-9 -mb-6">
                  <span>←</span>
                  <span className="text-blue-600 font-medium">Push</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (actveDS == "Singly Linked List") {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <div className="flex flex-wrap justify-center flex-row gap-3">
          {sampleArray.map((item, index) => (
            <div
              className="flex flex-row flex-nowrap  gap-4 items-center justify-center"
              key={item}
            >
              {index === 0 && (
                <div className="flex flex-row gap-2 text-center ">
                  <span className="text-blue-600 text-xl font-medium">
                    Head
                  </span>
                  <span>→</span>
                </div>
              )}

              <div
                className="border-dashed border-2 p-1 flex flex-nowrap rounded-lg border-gray-400"
                key={item}
              >
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={55}
                  text={`[${item}]`}
                />
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={45}
                  text={index === 5 ? "null" : "next"}
                />
              </div>
              {index !== 5 && (
                <div className="flex flex-col text-center ">
                  <span>→</span>
                </div>
              )}
              {index === 5 && (
                <div className="flex flex-row gap-1 items-center text-center ">
                  <span>←</span>
                  <span className="text-red-600 text-xl font-medium">Tail</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (actveDS == "Hash Table") {
    return (
      <div className="flex  flex-col gap- items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <p>K - key , V - value</p>
        <div className="flex  flex-col gap-3 overflow-y-scroll h-96 scrollbar-none flex-wrap justify-center  ">
          {sampleArray.map((item, index) => (
            <div
              className="flex flex-row  gap-1 items-center justify-start"
              key={item}
            >
              <p>{index}</p>

              <div className="flex flex-col text-center ">
                <span>→</span>
              </div>

              <div
                className=" flex flex-row  rounded-lg border-gray-400"
                key={item}
              >
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={70}
                  text={`K:.. ,V: ${item}`}
                />
                {index === 3 || index === 0 ? (
                  <div className="flex flex-row text-lg items-center gap-1 text-center ">
                    <div className="flex flex-col text-center ">
                      <span>→</span>
                    </div>
                    <RoughSquareDS
                      fill={"#FFF566"}
                      className={
                        " flex flex-row text-sm items-center justify-center"
                      }
                      height={30}
                      width={70}
                      text={`${index === 3 ? "K:.. ,V: 11" : "K:.. ,V: 32"}`}
                    />
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (actveDS == "Doubly Linked List") {
    return (
      <div className="flex  flex-col gap-4 items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <div className="flex  overflow-y-scroll h-96 scrollbar-none flex-wrap justify-center flex-row gap-3">
          {sampleArray.map((item, index) => (
            <div
              className="flex flex-col gap-1 items-center justify-center"
              key={item}
            >
              {index === 0 && (
                <div className="flex flex-crow gap-2 text-center ">
                  <span className="text-blue-600 text-xl font-medium">
                    Head
                  </span>
                  <span>↓</span>
                </div>
              )}

              <div
                className="border-dashed flex flex-row border-2 p-1   rounded-lg border-gray-400"
                key={item}
              >
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={55}
                  text={!index == 0 ? `prev` : `null`}
                />
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={55}
                  text={` [${item}]`}
                />
                <RoughSquareDS
                  fill={"#FFF566"}
                  className={
                    " flex flex-row text-sm items-center justify-center"
                  }
                  height={30}
                  width={45}
                  text={index === 5 ? "null" : "next"}
                />
              </div>
              {index !== 5 && (
                <div className="flex flex-col text-center ">
                  <span>↓</span>
                </div>
              )}
              {index === 5 && (
                <div className="flex flex-row gap-1 items-center text-center ">
                  <span>↑</span>
                  <span className="text-red-600 text-xl font-medium">Tail</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (actveDS == "Queue") {
    const sampleArray = [18, 33, 20, 81, 34, 54];
    return (
      <div className="flex flex-col gap-6 items-center justify-center">
        <p className="text-xl">{actveDS} Layout </p>
        <div className="flex flex-wrap justify-center items-center flex-row gap-">
          {sampleArray.map((item, index) => (
            <div className="" key={item}>
              {/* Pop Label */}
              {index === 0 && (
                <div className="flex flex-col text-center ">
                  <span className="text-black font-medium">Head</span>
                  <span>↓</span>
                </div>
              )}
              {index === 5 && (
                <div className="flex flex-col text-center ">
                  <span className="text-black font-medium">Tail</span>
                  <span>↓</span>
                </div>
              )}
              <RoughSquareDS
                fill={index == 5 || index == 0 ? "#e8e8e8 " : "#FFF566 "}
                className={"  flex flex-row items-center justify-center"}
                height={30}
                width={30}
                text={item}
              />
              {/* Pop Label */}
              {index === 0 && (
                <div className="flex flex-col text-center -top-7 -mb-6">
                  <span>↑</span>
                  <span className="text-red-600 font-medium">Pop</span>
                </div>
              )}
              {index === 5 && (
                <div className="flex flex-col text-center  mb-6">
                  <span>↑</span>
                  <span className="text-blue-600 font-medium">Push</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }
};

export default BoxRendering;
