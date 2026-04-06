import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="mb-4 flex items-center gap-2">
      <label className="mr-2 font-bold">Role:</label>
      <select value={role} onChange={(e) => setRole(e.target.value)}
        className="p-2 border rounded">
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleSwitcher;