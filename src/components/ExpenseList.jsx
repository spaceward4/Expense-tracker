function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) {
    return (
      <p className="mt-4 text-sm text-slate-500">
        No expenses yet. Add your first one above.
      </p>
    );
  }

  return (
    <div className="mt-4 overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">
              Date
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">
              Description
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">
              Category
            </th>
            <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">
              Amount (₦)
            </th>
            <th className="px-4 py-2 text-center text-xs font-semibold text-slate-600">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr
              key={e.id}
              className="border-t border-slate-100 hover:bg-slate-50"
            >
              <td className="px-4 py-2">{e.date}</td>
              <td className="px-4 py-2">{e.description}</td>
              <td className="px-4 py-2">{e.category}</td>
              <td className="px-4 py-2 text-right">
                {e.amount.toLocaleString()}
              </td>
              <td className="px-4 py-2 text-center">
                <button
                  onClick={() => onDelete(e.id)}
                  className="text-xs text-red-600 hover:text-red-700 underline underline-offset-2"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;