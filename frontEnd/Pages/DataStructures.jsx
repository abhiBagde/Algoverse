import React from "react";
import DSList from "../components/DSList";
import DsSection from "../components/DsSection";
import RoughTree from "../components/graphics/RoughTree";
import RoughGraph from "../components/graphics/RoughGraph";

const DataStructures = () => {
  return (
    <div className=" flex flex-row gap-6  relative top-5 h-[calc(100dvh-130px)] ">
      {" "}
      <DSList />
      <DsSection />
    </div>
  );
};

export default DataStructures;
