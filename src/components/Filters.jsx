import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { setFilter } = useContext(AppContext);

  return (
    <input
      type="text"
      placeholder="Search..."
      onChange={(e) => setFilter(e.target.value)}
      className="p-2 border w-full mb-3"
    />
  );
};

export default Filters;