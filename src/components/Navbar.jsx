import { Link } from "react-router-dom";
import { Plus, Wallet } from "lucide-react";
import { ROUTES } from "../routes/paths";
// import { routes } from "../routes/config";

const Navbar = () => {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16  items-center justify-between ">
        {/* Logo */}
        <Link
          to={ROUTES.dashboard}
          className="flex items-center gap-2 text-xl font-bold text-slate-800"
        >
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <Wallet size={20} />
          </div>
          <span>Expense Tracker</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to={ROUTES.transactions}
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Transactions
          </Link>

          {/* <Link
            to={ROUTES.addExpense}
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Add Expense
          </Link> */}
        </nav>

        {/* Action Button */}
        <Link
          to={ROUTES.addExpense}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Expense
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
