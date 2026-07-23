import { Children, createContext, useContext, useState } from "react";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [value, setValue] = useState(30); // slider value
  const [activeSection, setActiveSection] = useState("Tree Algorithms");
  const [activeAlgorithm, setActiveAlgorithm] = useState("Preorder Traversal");
  const access = localStorage.getItem("access");
  const [array, setArray] = useState([]);

  const [speed, setSpeed] = useState(300);
  const [animate, setAnimate] = useState(false);
  const [activeAlgorithmData, setActiveAlgorithmData] = useState(null);
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  return (
    <GlobalContext.Provider
      value={{
        value,
        setValue,
        speed,
        setSpeed,
        animate,
        setAnimate,

        activeSection,
        setActiveSection,
        VITE_API_URL,
        activeAlgorithm,
        setActiveAlgorithm,

        array,
        setArray,

        activeAlgorithmData,
        setActiveAlgorithmData,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
export const useGlobal = () => useContext(GlobalContext);
export default GlobalContext;
