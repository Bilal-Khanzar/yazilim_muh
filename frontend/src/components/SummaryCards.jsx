function formatCurrency(value) {
  if (value == null) return "-";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total income",
      value: formatCurrency(summary.total_income),
      accent: "from-emerald-400/90 to-emerald-500/50"
    },
    {
      label: "Total expenses",
      value: formatCurrency(summary.total_expenses),
      accent: "from-rose-400/90 to-rose-500/50"
    },
    {
      label: "Net balance",
      value: formatCurrency(summary.net_balance),
      accent:
        summary.net_balance >= 0
          ? "from-sky-400/90 to-sky-500/50"
          : "from-amber-400/90 to-amber-500/50"
    },
    {
      label: "Top category",
      value: summary.largest_category || "–",
      accent: "from-violet-400/90 to-violet-500/50"
    },
    {
      label: "Transactions",
      value: summary.num_transactions?.toLocaleString() ?? "–",
      accent: "from-cyan-400/90 to-cyan-500/50"
    }
  ];

  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="glass-card-soft p-4 flex flex-col gap-2 group overflow-hidden relative"
        >
          <div
            className={`absolute inset-0 opacity-40 bg-gradient-to-br ${card.accent} pointer-events-none`}
          />
          <div className="relative z-10">
            <p className="text-[11px] uppercase tracking-[0.15em] text-slate-300/80">
              {card.label}
            </p>
            <p className="mt-1 text-base md:text-lg font-semibold text-white group-hover:translate-y-[-1px] transition-transform">
              {card.value}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;

/**
 * SummaryCards — Top row stat cards on the dashboard.
 * Shows: Total Income, Total Expenses, Net Balance, Largest Category, Transaction Count.
 */

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const Card = ({ icon, label, value, color, subLabel }) => (
  <div className={`glass-card p-5 flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-200`}>
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${color}`}>
        {icon}
      </div>
      <span className="text-blue-300 text-sm font-medium">{label}</span>
    </div>
    <div className="text-2xl font-bold text-white">{value}</div>
    {subLabel && <div className="text-blue-400/70 text-xs">{subLabel}</div>}
  </div>
);

export default function SummaryCards({ data }) {
  const { total_income, total_expenses, net_balance, largest_category, transaction_count } = data;
  const isPositive = net_balance >= 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <Card
        icon="💰"
        label="Total Income"
        value={formatCurrency(total_income)}
        color="bg-green-500/20 text-green-400"
        subLabel="This period"
      />
      <Card
        icon="💸"
        label="Total Expenses"
        value={formatCurrency(total_expenses)}
        color="bg-red-500/20 text-red-400"
        subLabel="This period"
      />
      <Card
        icon={isPositive ? "📈" : "📉"}
        label="Net Balance"
        value={formatCurrency(net_balance)}
        color={isPositive ? "bg-blue-500/20 text-blue-400" : "bg-orange-500/20 text-orange-400"}
        subLabel={isPositive ? "In the green ✓" : "Over budget"}
      />
      <Card
        icon="🏆"
        label="Largest Category"
        value={largest_category}
        color="bg-purple-500/20 text-purple-400"
        subLabel="Top spending area"
      />
      <Card
        icon="🔢"
        label="Transactions"
        value={transaction_count}
        color="bg-cyan-500/20 text-cyan-400"
        subLabel="Total records"
      />
    </div>
  );
}
