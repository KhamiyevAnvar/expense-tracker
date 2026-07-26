import React from "react";

const ExpenseCard = ({ expense }) => {
  return (
    <div
      key={expense.id}
      className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
    >
      <div>
        <h3 className="font-semibold text-slate-800">{expense.title}</h3>

        <div className="mt-1 flex gap-3 text-sm text-slate-500">
          <span>{expense.category}</span>
          <span>•</span>
          <span>{expense.date}</span>
        </div>
      </div>

      <span
        className={`text-lg font-bold ${
          expense.type === "income" ? "text-green-500" : "text-red-500"
        }`}
      >
        {expense.type === "income" ? "+" : "-"}${expense.amount}
      </span>
    </div>
  );
};

export default ExpenseCard;
