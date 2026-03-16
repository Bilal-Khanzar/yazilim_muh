import React, { createContext, useContext, useState } from "react";

const FinanceDataContext = createContext(null);

export function FinanceDataProvider({ children }) {
  const [data, setData] = useState(null);

  return (
    <FinanceDataContext.Provider value={{ data, setData }}>
      {children}
    </FinanceDataContext.Provider>
  );
}

export function useFinanceData() {
  const ctx = useContext(FinanceDataContext);
  if (!ctx) {
    throw new Error("useFinanceData must be used within FinanceDataProvider");
  }
  return ctx;
}

