import { Pencil, Trash2 } from "lucide-react";
import React, { useState } from "react";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { useDispatch } from "react-redux";
import { deleteExpense, editExpense } from "../redux/expenseSlice";
import EditConfirmModal from "./EditConfirmModal";

const ExpenseCard = ({ expense }) => {
  const dispatch = useDispatch();
  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);

  function openEdit() {
    console.log("isleyir openDelete");
    if (isOpenEditModal) {
      setIsOpenEditModal(false);
    } else {
      setIsOpenEditModal(true);
      dispatch(editExpense(expense.id));
    }
  }

  function closeEdit() {
    console.log("isleyir closeEdit");
    setIsOpenEditModal(false);
  }

  function openDelete() {
    console.log("isleyir openDelete");
    if (isOpenDeleteModal) {
      setIsOpenDeleteModal(false);
    } else {
      setIsOpenDeleteModal(true);
    }
  }

  function closeDelete() {
    console.log("isleyir closeDelete");
    setIsOpenDeleteModal(false);
  }

  function onDeleteConfirm() {
    dispatch(deleteExpense(expense.id));
  }

  return (
    <div
      key={expense.id}
      className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
    >
      <div>
        <h3 className="font-semibold text-slate-800">{expense.title}</h3>

        <div className="mt-1 flex gap-3 text-sm text-slate-500">
          <span>{expense.category}</span>
          <span>•</span>
          <span>{expense.date}</span>
        </div>
      </div>

      <div className="flex justify-center items-center gap-3">
        <span
          className={`text-lg font-bold ${
            expense.type === "income" ? "text-green-500" : "text-red-500"
          }`}
        >
          {expense.type === "income" ? "+" : "-"}${expense.amount}
        </span>
        <button
          onClick={openEdit}
          className="rounded-lg p-2 text-blue-600 hover:bg-blue-100"
        >
          <Pencil size={20} />
        </button>

        <button
          onClick={openDelete}
          className="rounded-lg p-2 text-red-600 hover:bg-red-100"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <EditConfirmModal
        isOpen={isOpenEditModal}
        onClose={closeEdit}
        // onConfirm={onDeleteConfirm}
      />

      <DeleteConfirmModal
        isOpen={isOpenDeleteModal}
        onClose={closeDelete}
        onConfirm={onDeleteConfirm}
      />
    </div>
  );
};

export default ExpenseCard;
