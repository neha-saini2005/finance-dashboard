import React, { createContext, useState, useEffect } from "react";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : transactionsData;
  });

  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  
  const addTransaction = (tx) => {
    setTransactions([tx, ...transactions]);
  };

  
  const deleteTransaction = (id) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
  };

  return (
    <AppContext.Provider value={{
      transactions,
      role,
      setRole,
      filter,
      setFilter,
      addTransaction,
      deleteTransaction   
    }}>
      {children}
    </AppContext.Provider>
  );
};