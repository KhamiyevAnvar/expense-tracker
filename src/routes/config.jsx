import { PATHS } from "./paths";
import Dashboard from "../pages/Dashboard";
import AddExpense from "../pages/AddExpense";
import EditExpense from "../pages/EditExpense";
import NotFound from "../pages/NotFound";

export const routes = [
  {
    path: PATHS.DASHBOARD,
    element: <Dashboard />,
  },
  {
    path: PATHS.ADD_EXPENSE,
    element: <AddExpense />,
  },
  {
    path: PATHS.EDIT_EXPENSE,
    element: <EditExpense />,
  },

  {
    path: PATHS.NOT_FOUND,
    element: <NotFound />,
  },
];
