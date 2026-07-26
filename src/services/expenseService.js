import { expensesManual } from "../data/expensesManual";

export const getExpenses = () => {
  const data = localStorage.getItem("expenses");

  if (data) {
    return JSON.parse(data);
  }

  localStorage.setItem("expenses", JSON.stringify(expensesManual));

  return expensesManual;
};

export const saveExpenses = (expenses) => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
