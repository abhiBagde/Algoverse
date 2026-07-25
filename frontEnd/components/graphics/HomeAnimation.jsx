import React, { act, useState, useEffect } from "react";

import RoughSquareDS from "./RoughSquareDS";

const HomeAnimation = ({ className }) => {
  //Generating array
  const [sampleArray, setSampleArray] = useState([]);
  const generateArray = () => {
    const array = Array.from(
      { length: 100 },
      () => Math.floor(Math.random() * 50) + 1,
    );
    setSampleArray(array);
    return;
  };
  const sampleArrayD = [
    1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 1,
    1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1,
    0, 0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1,
    1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1,
  ];
  useEffect(() => {
    generateArray();
  }, []);
  return (
    <div className={`${className}`}>
      <div className="flex flex-col gap-4 items-center justify-center">
        <div className="flex w-100 flex-wrap justify-center flex-row ">
          {sampleArrayD.map((item) => (
            <div className="" key={item}>
              <RoughSquareDS
                fill={"#cfcfcf"}
                className={" flex flex-row items-center justify-center"}
                height={30}
                width={30}
                text={item}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeAnimation;
