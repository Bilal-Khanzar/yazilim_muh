import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function TopMerchantsBar({ data }) {
  if (!data || data.length === 0) {
    return (
      <p className="text-xs text-slate-400">
        No clear top merchants yet. Upload more transactions to see this view.
      </p>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 32 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
          <XAxis
            dataKey="description"
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            tickMargin={6}
            interval={0}
            angle={-35}
            textAnchor="end"
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            tickFormatter={(value) =>
              new Intl.NumberFormat("en-US", {
                notation: "compact",
                maximumFractionDigits: 1
              }).format(value)
            }
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgb(15 23 42)",
              borderRadius: "0.75rem",
              border: "1px solid rgba(148, 163, 184, 0.4)",
              fontSize: "0.75rem"
            }}
            formatter={(value) =>
              new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0
              }).format(value)
            }
          />
          <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TopMerchantsBar;

/**
 * TopMerchantsBar — Horizontal bar chart of top spending merchants.
 * Uses Recharts BarChart.
 */

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const BAR_COLORS = [
  "#3b82f6","#6366f1","#8b5cf6","#a855f7","#ec4899","#f43f5e","#f59e0b","#10b981",
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-900 border border-blue-400/30 rounded-xl px-4 py-3 text-sm shadow-xl">
        <p className="text-blue-300 font-semibold mb-1">{payload[0].payload.merchant}</p>
        <p className="text-white font-bold">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function TopMerchantsBar({ data }) {
  const chartData = data.top_merchants.slice(0, 8).map((m) => ({
    merchant: m.merchant.length > 18 ? m.merchant.slice(0, 18) + "…" : m.merchant,
    amount: m.amount,
  }));

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">Top Spending Merchants</h3>
        <p className="text-slate-500 text-sm">Where you spend the most</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} layout="vertical" margin={{ left: 16, right: 24, top: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis
            type="number"
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickFormatter={(v) => `$${v}`}
          />
          <YAxis
            type="category"
            dataKey="merchant"
            tick={{ fontSize: 11, fill: "#475569" }}
            width={110}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="amount" radius={[0, 6, 6, 0]}>
            {chartData.map((_, index) => (
              <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
