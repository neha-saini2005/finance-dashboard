import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TransactionItem from "./TransactionItem";
import Filters from "./Filters";

const Transactions = () => {
  const { transactions, filter, role, addTransaction } = useContext(AppContext);

  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense"); // 🔥 NEW

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  const handleAdd = () => {
    if (!category || !amount) return;

    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: Number(amount),
      category,
      type: type // 🔥 UPDATED
    };

    addTransaction(newTx);
    setCategory("");
    setAmount("");
    setType("expense");
    setShowForm(false);
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Transactions</h2>

      {/* Admin Button */}
      {role === "admin" && (
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-4 py-2 rounded mb-3 hover:bg-blue-600 transition"
        >
          + Add Transaction
        </button>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white p-4 mb-4 rounded-xl shadow-md flex gap-2 items-center">

          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded w-1/4"
          />

          <input
            placeholder="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded w-1/4"
          />

          {/* 🔥 NEW: Type dropdown */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Add
          </button>
        </div>
      )}

      {/* Filter */}
      <Filters />

      {/* Transactions List */}
      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center mt-4">
          No transactions yet. Add one to get started 🚀
        </p>
      ) : (
        filtered.map(tx => (
          <TransactionItem key={tx.id} tx={tx} />
        ))
      )}
    </div>
  );
};

export default Transactions;