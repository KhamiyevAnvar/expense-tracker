import React from "react";
import Summary from "../components/Summary";
import Navbar from "../components/Navbar";
import ExpenseList from "../components/ExpenseList";
import Filter from "../components/Filter";

function Dashboard() {
  return (
    <div className="px-8">
      <Navbar />
      <div className="mt-4" />
      <Summary />
      <div className="mt-4" />
      <ExpenseList />
    </div>
  );
}

export default Dashboard;
