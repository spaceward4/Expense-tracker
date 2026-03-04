import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

function Expenses({ expenses, onAddExpense, onDeleteExpense }) {
  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900">Expenses</h1>
      <p className="text-sm text-slate-500">
        Track your day-to-day spending.
      </p>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] gap-6">
        <ExpenseForm onAdd={onAddExpense} />
        <div>
          <h2 className="font-semibold text-slate-800 mb-1">
            All expenses
          </h2>
          <ExpenseList expenses={expenses} onDelete={onDeleteExpense} />
        </div>
      </div>
    </div>
  );
}

export default Expenses;