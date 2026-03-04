import SummaryCards from "../components/SummaryCards";
import ExpenseList from "../components/ExpenseList";

function Dashboard({ expenses, onDeleteExpense }) {
  const recent = expenses.slice(-5).reverse(); // last 5

  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="text-sm text-slate-500">
        Overview of your recent spending.
      </p>

      <SummaryCards expenses={expenses} />

      <h2 className="mt-6 font-semibold text-slate-800">
        Recent expenses
      </h2>
      <ExpenseList expenses={recent} onDelete={onDeleteExpense} />
    </div>
  );
}

export default Dashboard;