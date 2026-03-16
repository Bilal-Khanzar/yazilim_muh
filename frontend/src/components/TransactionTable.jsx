function TransactionTable({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-card-soft p-4">
        <h2 className="text-sm font-medium text-slate-100 mb-2">
          Recent transactions
        </h2>
        <p className="text-xs text-slate-400">
          We could not detect any transactions. Please check your upload.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card-soft p-4 max-h-[420px] flex flex-col">
      <h2 className="text-sm font-medium text-slate-100 mb-3">
        Recent transactions
      </h2>
      <div className="relative -mx-3 -mb-3 flex-1">
        <div className="overflow-auto px-3 pb-3">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="sticky top-0 bg-slate-900/80 backdrop-blur z-10">
              <tr className="text-slate-300/80">
                <th className="py-2 pr-3 font-medium">Date</th>
                <th className="py-2 px-3 font-medium">Description</th>
                <th className="py-2 px-3 font-medium text-right">Amount</th>
                <th className="py-2 pl-3 font-medium text-right">Category</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 80).map((tx, index) => {
                const isIncome = tx.type === "income";
                const amount = new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0
                }).format(Math.abs(tx.amount));

                return (
                  <tr
                    key={`${tx.date}-${tx.description}-${index}`}
                    className="border-t border-slate-800/60 hover:bg-slate-800/60 transition-colors"
                  >
                    <td className="py-1.5 pr-3 whitespace-nowrap text-slate-200/90">
                      {tx.date}
                    </td>
                    <td className="py-1.5 px-3 text-slate-200/90">
                      <span className="line-clamp-1">{tx.description}</span>
                    </td>
                    <td className="py-1.5 px-3 text-right font-medium">
                      <span className={isIncome ? "text-emerald-400" : "text-rose-400"}>
                        {isIncome ? "+" : "-"}
                        {amount}
                      </span>
                    </td>
                    <td className="py-1.5 pl-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-600/60 text-[10px] text-slate-200/90">
                        {tx.category}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TransactionTable;

/**
 * TransactionTable — Scrollable table of all transactions.
 */

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export default function TransactionTable({ transactions }) {
  if (!transactions?.length) return null;

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">All Transactions</h3>
        <p className="text-slate-500 text-sm">{transactions.length} records found</p>
      </div>

      <div className="overflow-x-auto max-h-80 overflow-y-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Date</th>
              <th className="text-left px-4 py-3 font-semibold">Description</th>
              <th className="text-left px-4 py-3 font-semibold">Category</th>
              <th className="text-right px-4 py-3 font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr
                key={i}
                className={`border-b border-slate-100 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}
              >
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{tx.date}</td>
                <td className="px-4 py-3 text-slate-700 max-w-xs truncate">{tx.description}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    {tx.category}
                  </span>
                </td>
                <td className={`px-4 py-3 text-right font-semibold tabular-nums ${tx.amount >= 0 ? "text-green-600" : "text-red-500"}`}>
                  {formatCurrency(tx.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
