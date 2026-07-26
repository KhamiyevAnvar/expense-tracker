import React from "react";
import Summary from "../components/Summary";
import Navbar from "../components/Navbar";
import ExpenseList from "../components/ExpenseList";

function Dashboard() {
  return (
    <div className="px-8">
      <Navbar />
      <div className="mt-4" />
      <Summary />
      <ExpenseList />
    </div>
  );
}

export default Dashboard;
