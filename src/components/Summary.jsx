import { ArrowDownCircle, ArrowUpCircle, Wallet, Receipt } from "lucide-react";
import { useMemo } from "react";
import { useSelector } from "react-redux";

const Summary = () => {
  const expenses = useSelector((state) => state.expense.expenses);

  const summary = useMemo(() => {
    const income = expenses
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + Number(item.amount), 0);

    const expense = expenses
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + Number(item.amount), 0);

    return {
      income,
      expense,
      balance: income - expense,
      transactions: expenses.length,
    };
  }, [expenses]);

  return (
    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Wallet size={24} />
          </span>

          <span className="text-xs font-medium text-slate-500">
            Total Balance
          </span>
        </div>

        <h2 className="text-3xl font-bold text-slate-900">
          ${summary.balance}
        </h2>

        <p className="mt-2 text-sm text-slate-500">Current available balance</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-xl bg-green-100 p-3 text-green-600">
            <ArrowDownCircle size={24} />
          </span>

          <span className="text-xs font-medium text-slate-500">
            Total Income
          </span>
        </div>

        <h2 className="text-3xl font-bold text-green-600">${summary.income}</h2>

        <p className="mt-2 text-sm text-slate-500">Money received this month</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-xl bg-red-100 p-3 text-red-600">
            <ArrowUpCircle size={24} />
          </span>

          <span className="text-xs font-medium text-slate-500">
            Total Expense
          </span>
        </div>

        <h2 className="text-3xl font-bold text-red-600">${summary.expense}</h2>

        <p className="mt-2 text-sm text-slate-500">Money spent this month</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Receipt size={24} />
          </span>

          <span className="text-xs font-medium text-slate-500">
            Transactions
          </span>
        </div>

        <h2 className="text-3xl font-bold text-slate-900">
          {summary.transactions}
        </h2>

        <p className="mt-2 text-sm text-slate-500">Total recorded operations</p>
      </div>
    </section>
  );
};

export default Summary;
