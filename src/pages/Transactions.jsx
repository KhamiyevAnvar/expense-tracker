import { Filter } from "lucide-react";
import React from "react";
import ExpenseList from "../components/ExpenseList";

function Transactions() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Transactions</h1>

        <p className="mt-2 text-slate-500">
          View, search and manage all your income and expense transactions.
        </p>
      </div>
      <ExpenseList />
    </div>
  );
}

export default Transactions;
