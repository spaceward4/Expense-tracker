function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const count = expenses.length;
  const avg = count ? (total / count).toFixed(2) : 0;

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <p className="text-xs text-slate-500">Total spent</p>
        <p className="text-2xl font-bold mt-1">
          ₦{total.toLocaleString()}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <p className="text-xs text-slate-500">Number of expenses</p>
        <p className="text-2xl font-bold mt-1">{count}</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <p className="text-xs text-slate-500">Average per expense</p>
        <p className="text-2xl font-bold mt-1">₦{avg}</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:col-span-3">
        <p className="text-xs text-slate-500 mb-2">By category</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(byCategory).length === 0 && (
            <span className="text-xs text-slate-400">No data yet.</span>
          )}
          {Object.entries(byCategory).map(([cat, amount]) => (
            <span
              key={cat}
              className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs"
            >
              {cat}: ₦{amount.toLocaleString()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;