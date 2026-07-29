export const PATHS = {
  DASHBOARD: "/",
  TRANSACTIONS: "/transactions",
  ADD_EXPENSE: "/expense/add",
  EDIT_EXPENSE: "/expense/edit/:id",
  NOT_FOUND: "*",
};

export const ROUTES = {
  dashboard: "/",
  transactions: "/transactions",
  addExpense: "/expense/add",
  editExpense: (id) => `/expenses/edit/${id}`,
};
