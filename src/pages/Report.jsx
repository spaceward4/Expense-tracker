function Reports({ expenses }) {
  const byMonth = expenses.reduce((acc, e) => {
    if (!e.date) return acc;
    const monthKey = e.date.slice(0, 7); // YYYY-MM
    acc[monthKey] = (acc[monthKey] || 0) + e.amount;
    return acc;
  }, {});

  const entries = Object.entries(byMonth).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  return (
    <div className="px-4 py-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
      <p className="text-sm text-slate-500 mb-4">
        Basic monthly totals based on your expenses.
      </p>

      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">No data yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200 max-w-md">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">
                  Month
                </th>
                <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">
                  Total spent (₦)
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map(([month, total]) => (
                <tr
                  key={month}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-4 py-2">{month}</td>
                  <td className="px-4 py-2 text-right">
                    ₦{total.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Reports;