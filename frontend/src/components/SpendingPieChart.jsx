import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#38bdf8",
  "#22c55e",
  "#f97316",
  "#a855f7",
  "#f97373",
  "#0ea5e9",
  "#eab308",
  "#ec4899",
  "#14b8a6",
  "#6366f1"
];

function SpendingPieChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <p className="text-xs text-slate-400">
        Not enough expense data yet to show a category breakdown.
      </p>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="category"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.category}
                fill={COLORS[index % COLORS.length]}
                className="transition-opacity duration-200 hover:opacity-80"
              />
            ))}
          </Pie>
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
          <Legend
            wrapperStyle={{ fontSize: "0.7rem", paddingTop: "0.5rem" }}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingPieChart;

/**
 * SpendingPieChart — Spending breakdown by category.
 * Uses Recharts PieChart with custom Legend.
 */

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899",
  "#f59e0b", "#10b981", "#06b6d4", "#f43f5e",
];

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const { name, value } = payload[0];
    return (
      <div className="bg-slate-900 border border-blue-400/30 rounded-xl px-4 py-3 text-sm shadow-xl">
        <p className="text-blue-300 font-semibold">{name}</p>
        <p className="text-white font-bold">{formatCurrency(value)}</p>
      </div>
    );
  }
  return null;
};

export default function SpendingPieChart({ data }) {
  const chartData = data.category_breakdown
    .filter((c) => c.category !== "Income")
    .map((c) => ({ name: c.category, value: c.amount }));

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">Spending by Category</h3>
        <p className="text-slate-500 text-sm">Where your money is going</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={10}
            formatter={(value) => (
              <span style={{ color: "#475569", fontSize: "12px" }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
