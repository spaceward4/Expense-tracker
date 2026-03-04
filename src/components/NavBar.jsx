import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const linkBase =
  "block px-3 py-2 rounded-md text-sm font-medium transition-colors";
const activeClass = "bg-blue-600 text-white";
const inactiveClass = "text-slate-700 hover:bg-blue-50";

const makeClass = ({ isActive }) =>
  `${linkBase} ${isActive ? activeClass : inactiveClass}`;

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-20 bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
              ₦
            </span>
            <span className="font-semibold text-lg text-slate-800">
              ExpenseTracker
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex gap-2">
            <NavLink to="/" className={makeClass}>
              Dashboard
            </NavLink>
            <NavLink to="/expenses" className={makeClass}>
              Expenses
            </NavLink>
            <NavLink to="/budgets" className={makeClass}>
              Budgets
            </NavLink>
            <NavLink to="/reports" className={makeClass}>
              Reports
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Open main menu</span>
            {/* simple burger icon */}
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-slate-700" />
              <span className="block w-5 h-0.5 bg-slate-700" />
              <span className="block w-5 h-0.5 bg-slate-700" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink
              to="/"
              className={makeClass}
              onClick={() => setOpen(false)}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/expenses"
              className={makeClass}
              onClick={() => setOpen(false)}
            >
              Expenses
            </NavLink>
            <NavLink
              to="/budgets"
              className={makeClass}
              onClick={() => setOpen(false)}
            >
              Budgets
            </NavLink>
            <NavLink
              to="/reports"
              className={makeClass}
              onClick={() => setOpen(false)}
            >
              Reports
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;