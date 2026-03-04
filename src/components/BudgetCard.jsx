function BudgetCard({ category, limit, spent }) {
  const remaining = limit - spent;
  const percent = Math.min(100, Math.round((spent / limit) * 100));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-sm space-y-1">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-slate-800">{category}</h3>
        <span className="text-[11px] text-slate-500">{percent}% used</span>
      </div>
      <p>Limit: ₦{limit.toLocaleString()}</p>
      <p>Spent: ₦{spent.toLocaleString()}</p>
      <p
        className={
          remaining >= 0 ? "text-emerald-600" : "text-red-600 font-medium"
        }
      >
        Remaining: ₦{remaining.toLocaleString()}
      </p>
      <div className="h-2 w-full bg-slate-200 rounded-full mt-2 overflow-hidden">
        <div
          className={`h-2 ${
            remaining >= 0 ? "bg-emerald-500" : "bg-red-500"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default BudgetCard;