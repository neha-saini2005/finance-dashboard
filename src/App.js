import React from "react";
import { AppProvider } from "./context/AppContext";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";

function App() {
  return (
    <AppProvider>
      <div className="p-6 bg-gradient-to-r from-gray-100 to-gray-200 min-h-screen">
        <RoleSwitcher />
        <Dashboard />
        <Transactions />
        <Insights />
      </div>
    </AppProvider>
  );
}

export default App;