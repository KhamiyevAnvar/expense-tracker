import { createSlice } from "@reduxjs/toolkit";
import {
  formatDate,
  getExpenses,
  saveExpenses,
} from "../services/expenseService";

const initialState = {
  value: 0,
  loading: false,
  expenses: getExpenses(),
};

export const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    addExpense: (state, action) => {
      const newExpense = {
        id: state.expenses.length + 1,
        ...action.payload,
        date: formatDate(action.payload.date),
      };

      state.expenses = [...state.expenses, newExpense];
      console.log(state.expenses);
      saveExpenses(state.expenses);
    },
    deleteExpense: (state) => {
      state.value -= 1;
    },
    updateExpense: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { addExpense, deleteExpense, updateExpense } =
  expenseSlice.actions;

export default expenseSlice.reducer;
