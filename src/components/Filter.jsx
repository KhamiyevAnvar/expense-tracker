import React, { useEffect, useState } from "react";

function Filter({ expenses, onFilterChange }) {
  const [filterExpenses, setFilterExpenses] = useState({
    search: "",
    category: "",
    date: "",
    type: "",
  });

  function addFilter(e) {
    const name = e.target.name;
    const value = e.target.value;

    const newFilters = {
      ...filterExpenses,
      [name]: value,
    };

    const newExpenses = expenses.filter((item) => {
      return Object.entries(newFilters).every(([key, value]) => {
        if (!value) return true;

        if (key === "search") {
          return item.title.toLowerCase().includes(value.toLowerCase());
        }

        return item[key] === value;
      });
    });

    onFilterChange(newExpenses);
    setFilterExpenses(newFilters);
  }

  useEffect(() => {
    console.log(filterExpenses);
  }, [filterExpenses]);

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-slate-800">Filters</h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Search Title
            </label>
            <input
              onChange={addFilter}
              name="search"
              type="text"
              placeholder="Search..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Category
            </label>

            <select
              onChange={addFilter}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
              name="category"
            >
              <option value="">All Categories</option>
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Health</option>
              <option>Salary</option>
              <option>Freelance</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Date
            </label>

            <input
              onChange={addFilter}
              name="date"
              type="date"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Type
            </label>

            <select
              onChange={addFilter}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
              name="type"
            >
              <option value="">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filter;
