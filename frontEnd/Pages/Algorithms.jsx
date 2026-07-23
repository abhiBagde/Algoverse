import React, { useEffect, useState } from "react";
import SideBarAlgorithm from "../components/SideBarAlgorithm";
import AlgorithmSection from "../components/AlgorithmSection";
import axios from "axios";
import GlobalContext, {
  GlobalProvider,
  useGlobal,
} from "../components/globalVar";
import RoughGraph from "../components/graphics/RoughTree";
const Algorithms = () => {
  const { activeAlgorithm, activeSection, setActiveAlgorithm } = useGlobal();

  return (
    <div className=" flex flex-row gap-6 relative top-5 h-[calc(100dvh-120px)] ">
      <SideBarAlgorithm />
      <AlgorithmSection />
    </div>
  );
};

export default Algorithms;
