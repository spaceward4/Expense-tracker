import BudgetCard from "../components/BudgetCard";

function Budgets({ expenses }) {
  const categories = ["Food", "Transport", "Bills", "Shopping", "Other"];
  const limits = {
    Food: 100000,
    Transport: 50000,
    Bills: 80000,
    Shopping: 60000,
    Other: 30000,
  };

  const spentByCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900">Budgets</h1>
      <p className="text-sm text-slate-500">
        Simple budgets per category (demo data).
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <BudgetCard
            key={cat}
            category={cat}
            limit={limits[cat]}
            spent={spentByCategory[cat] || 0}
          />
        ))}
      </div>
    </div>
  );
}

export default Budgets;