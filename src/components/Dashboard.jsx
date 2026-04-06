import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "./SummaryCard";
import Charts from "./Charts";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <SummaryCard title="Balance" value={income - expense} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expense} />
      </div>

      <Charts transactions={transactions} />
    </div>
  );
};

export default Dashboard;