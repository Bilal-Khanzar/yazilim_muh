import React from 'react';

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { 
    style: "currency", 
    currency: "USD",
    maximumFractionDigits: 0 
  }).format(n);

export default function TransactionTable({ transactions }) {
  // Eğer veri yoksa kullanıcıya bilgi ver
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-card-light p-6">
        <h3 className="text-slate-800 font-bold text-lg mb-2">Recent Transactions</h3>
        <p className="text-slate-500 text-sm italic">
          We could not detect any transactions. Please check your upload.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">All Transactions</h3>
        <p className="text-slate-500 text-sm">{transactions.length} records found</p>
      </div>

      {/* Kaydırılabilir tablo alanı */}
      <div className="overflow-x-auto max-h-[450px] overflow-y-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="sticky top-0 bg-slate-900 text-white z-10">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx, i) => {
              const isIncome = tx.type === "income" || tx.amount > 0;
              
              return (
                <tr
                  key={`${tx.date}-${i}`}
                  className={`hover:bg-blue-50/50 transition-colors ${
                    i % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                  }`}
                >
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                    {tx.date}
                  </td>
                  <td className="px-4 py-3 text-slate-700 max-w-xs truncate font-medium">
                    {tx.description}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-blue-100 text-blue-700 border border-blue-200">
                      {tx.category}
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-right font-bold tabular-nums ${
                    isIncome ? "text-emerald-600" : "text-rose-500"
                  }`}>
                    {isIncome ? "+" : ""}{formatCurrency(tx.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}