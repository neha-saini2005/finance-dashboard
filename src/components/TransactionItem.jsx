import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TransactionItem = ({ tx }) => {

  
  const { role, deleteTransaction } = useContext(AppContext);

  return (
    <div className="bg-white p-4 mb-3 rounded-xl shadow flex justify-between items-center hover:shadow-md transition">

    
      <div>
        <p className="font-medium">{tx.category}</p>
        <small className="text-gray-500">{tx.date}</small>
      </div>

     
      <div className={tx.type === "income" ? "text-green-500 font-bold" : "text-red-500 font-bold"}>
        ₹ {tx.amount}
      </div>

      
      {role === "admin" && (
        <div className="flex gap-3">
          <button className="text-blue-500 hover:underline">
            Edit
          </button>

          <button
            onClick={() => deleteTransaction(tx.id)}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
        </div>
      )}

    </div>
  );
};

export default TransactionItem;