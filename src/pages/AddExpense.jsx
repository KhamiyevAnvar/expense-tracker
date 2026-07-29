import React from "react";
import { useDispatch } from "react-redux";
import { addExpense } from "../redux/expenseSlice";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../routes/paths";
import { toast } from "react-toastify";
import ExpenseForm from "../components/ExpenseForm";

const AddExpense = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    dispatch(addExpense(data));
    toast.success("Uğurla əlavə edildi.");
    navigate(ROUTES.dashboard);
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Add Transaction
      </h1>

      <ExpenseForm
        onSubmit={onSubmit}
        onClose={() => navigate(ROUTES.dashboard)}
        buttonText="Save Transaction"
      />
    </div>
  );
};

export default AddExpense;
