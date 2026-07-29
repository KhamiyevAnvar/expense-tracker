import { Route, Routes } from "react-router-dom";
import "./App.css";
// import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import EditExpense from "./pages/EditExpense";
import NotFound from "./pages/NotFound";
import { routes } from "./routes/config";

import { ToastContainer } from "react-toastify";
export default function App() {
  return (
    <>
      {/* <Navbar /> */}

      <div className="p-4">
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}

          {/* <Route path="/" element={<Dashboard />} />
          <Route path="/expense/add" element={<AddExpense />} />
          <Route path="/blog/:id" element={<PostDetail />} />
          <Route path="/blog/edit/:id" element={<Edit />} />
         
          <Route path="/user" element={<User />} /> */}
        </Routes>
        <ToastContainer />
      </div>
    </>
  );
}
