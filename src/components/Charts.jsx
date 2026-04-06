import React from "react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis } from "recharts";

const Charts = ({ transactions }) => {

  const data = [
    { name: "Income", value: transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0) },
    { name: "Expense", value: transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0) }
  ];

  return (
    <div className="grid grid-cols-2 gap-6">

      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          {data.map((_, i) => <Cell key={i} />)}
        </Pie>
      </PieChart>

      <LineChart width={400} height={300} data={transactions}>
        <XAxis dataKey="date" />
        <YAxis />
        <Line dataKey="amount" />
      </LineChart>

    </div>
  );
};

export default Charts;