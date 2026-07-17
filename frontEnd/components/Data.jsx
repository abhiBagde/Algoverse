import React, { createContext, useContext } from "react";

const Data = createContext();

const DataProvider = ({ children }) => {
    const [value, setValue] = useState(50); // slider value
  const [activeSection, setActiveSection] = useState(null);
  const [activeAlgorithm, setActiveAlgorithm] = useState("Bubble Sort");
  const access = localStorage.getItem("access");
  const [array, setArray] = useState([]);
  const [activeAlgorithmData, setActiveAlgorithmData] = useState(null);
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  return <Data.Provider value={value ,VITE_API_URL, setValue ,activeSection,access,activeAlgorithmData,setActiveSection,setActiveAlgorithm,setActiveAlgorithmData,setArray,array }>{children}</Data.Provider>;
};

export default Data;
export const useData = () => useContext(Data);