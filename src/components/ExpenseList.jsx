import React, { useEffect, useState } from "react";
import ExpenseCard from "./ExpenseCard";
import { useSelector } from "react-redux";
import Filter from "./Filter";

const ExpenseList = () => {
  const expenses = useSelector((state) => state.expense.expenses);
  const [filteredExpenses, setFilteredExpenses] = useState([]);

  useEffect(() => {
    setFilteredExpenses(expenses);
  }, [expenses]);

  return (
    <>
      <Filter expenses={expenses} onFilterChange={setFilteredExpenses} />

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Recent Expenses</h2>

          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {filteredExpenses.map((expense) => (
            <ExpenseCard key={expense.id} expense={expense} />
          ))}
        </div>
      </section>
    </>
  );
};

export default ExpenseList;
