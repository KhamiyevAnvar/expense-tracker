import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../routes/paths";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6">
      <div className="max-w-lg rounded-3xl border border-slate-700 bg-slate-800/70 p-10 text-center shadow-2xl backdrop-blur">
        <p className="text-lg font-semibold uppercase tracking-[0.4em] text-blue-400">
          Error 404
        </p>

        <h1 className="mt-4 text-8xl font-extrabold text-white">404</h1>

        <h2 className="mt-4 text-3xl font-bold text-white">
          Oops! Page not found
        </h2>

        <p className="mt-4 text-slate-300">
          The page you're looking for doesn't exist, may have been moved, or the
          URL might be incorrect.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to={ROUTES.dashboard}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Dashboard
          </Link>

          <button
            onClick={() => window.history.back()}
            className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
