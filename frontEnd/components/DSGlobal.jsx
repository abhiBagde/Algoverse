import { createContext, useContext, useState } from "react";

const DSContext = createContext();

export const DSProvider = ({ children }) => {
  const [actveDS, setActiveDS] = useState(null);
  const [activeDSSection, setActiveDSSection] = useState(null);
  const [activeDsData, setActiveDsData] = useState(null);
  const VITE_API_URL = import.meta.env.VITE_API_URL;
  return (
    <DSContext.Provider
      value={{
        actveDS,
        VITE_API_URL,
        setActiveDS,
        activeDsData,
        setActiveDsData,
        activeDSSection,
        setActiveDSSection,
      }}
    >
      {children}
    </DSContext.Provider>
  );
};
export const useDS = () => useContext(DSContext);
export default DSContext;
