import React from "react";
import AddExpense from "../pages/AddExpense";
import ExpenseForm from "./ExpenseForm";
import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
import { updateExpense } from "../redux/expenseSlice";
import { toast } from "react-toastify";
import { ROUTES } from "../routes/paths";

const EditConfirmModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  const defaultValues = useSelector((state) => state.expense.value);

  if (!isOpen) return null;

  const onSubmit = (data) => {
    dispatch(updateExpense(data));
    toast.success("Uğurla  yenilendi.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm">
      <div className="flex min-h-full justify-center p-6">
        <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
          <ExpenseForm
            onSubmit={onSubmit}
            onClose={onClose}
            defaultValues={defaultValues}
            buttonText="Save Transaction"
          />
        </div>
      </div>
    </div>
  );
};

export default EditConfirmModal;
