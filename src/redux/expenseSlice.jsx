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
    deleteExpense: (state, action) => {
      state.expenses = state.expenses = state.expenses.filter(
        (item) => item.id !== action.payload,
      );

      console.log(state.expenses);
      saveExpenses(state.expenses);
    },
    editExpense: (state, action) => {
      state.value = state.expenses.find((item) => item.id == action.payload);
    },
    updateExpense: (state, action) => {
      console.log("old", state.expenses);
      console.log("payload", action.payload);
      state.expenses = state.expenses.map((item) => {
        if (item.id === action.payload.id) {
          return {
            ...item,
            ...action.payload,
          };
        }

        return item;
      });

      saveExpenses(state.expenses);
    },
  },
});

export const { addExpense, deleteExpense, editExpense, updateExpense } =
  expenseSlice.actions;

export default expenseSlice.reducer;
