import React, { createContext, useState } from "react";

export const TempUnitContext = createContext();

export const TempUnitProvider = ({ children }) => {
  const [isCelsius, setIsCelsius] = useState(true);

  const toggleUnit = () => setIsCelsius((prev) => !prev);

  return (
    <TempUnitContext.Provider value={{ isCelsius, toggleUnit }}>
      {children}
    </TempUnitContext.Provider>
  );
};
