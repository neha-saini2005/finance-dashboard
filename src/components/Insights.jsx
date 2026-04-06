import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const categories = {};

  let totalExpense = 0;

  transactions.forEach(t => {
    if (t.type === "expense") {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
      totalExpense += t.amount;
    }
  });

  const maxCategory =
    Object.keys(categories).length > 0
      ? Object.keys(categories).reduce((a, b) =>
          categories[a] > categories[b] ? a : b
        )
      : "None";

  return (
    <div className="mt-6 bg-white p-4 rounded-xl shadow-md">
      <h2 className="font-bold text-lg mb-2">Insights</h2>

      {/* Highest Spending */}
      <p className="mb-1">
        Highest Spending Category: <span className="font-medium">{maxCategory}</span>
      </p>

      {/* Total Transactions */}
      <p className="mb-1">
        Total Transactions: <span className="font-medium">{transactions.length}</span>
      </p>

      {/* Total Expense */}
      <p>
        Total Expense:{" "}
        <span className="font-medium text-red-500">₹ {totalExpense}</span>
      </p>
    </div>
  );
};

export default Insights;