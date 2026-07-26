export const PATHS = {
  DASHBOARD: "/",
  ADD_EXPENSE: "/expense/add",
  EDIT_EXPENSE: "/expense/edit/:id",
  NOT_FOUND: "*",
};

export const ROUTES = {
  dashboard: "/",
  addExpense: "/expense/add",
  editExpense: (id) => `/expenses/edit/${id}`,
};
