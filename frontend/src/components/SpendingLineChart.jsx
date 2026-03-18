import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-slate-900 border border-blue-400/30 rounded-xl px-4 py-3 text-sm shadow-xl">
        <p className="text-blue-300 font-semibold mb-1">{label}</p>
        <p className="text-white font-bold">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function SpendingLineChart({ data }) {
  // Veri kontrolü: spending_over_time yoksa hata vermemesi için boş dizi dönüyoruz
  const chartData = data?.spending_over_time?.map((d) => ({
    date: d.date,
    amount: d.amount,
  })) || [];

  if (chartData.length === 0) {
    return (
      <div className="glass-card-light p-6 flex items-center justify-center h-64">
        <p className="text-slate-500 text-sm">No spending data available yet.</p>
      </div>
    );
  }

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">Spending Over Time</h3>
        <p className="text-slate-500 text-sm">Weekly expenditure trend</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#64748b" }}
              tickFormatter={(v) => v.slice(5)} // MM-DD formatı
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#64748b" }}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#3b82f6"
              strokeWidth={2.5}
              fill="url(#spendGradient)"
              dot={{ fill: "#3b82f6", strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: "#1d4ed8" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}