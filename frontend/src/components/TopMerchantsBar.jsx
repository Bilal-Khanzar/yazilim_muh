import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { 
    style: "currency", 
    currency: "USD", 
    maximumFractionDigits: 0 
  }).format(n);

const BAR_COLORS = [
  "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e", "#f59e0b", "#10b981",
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
  // Veri kontrolü ve map işlemi (Senin projenin veri yapısı: top_merchants)
  const chartData = data?.top_merchants?.slice(0, 8).map((m) => ({
    merchant: m.merchant.length > 18 ? m.merchant.slice(0, 18) + "…" : m.merchant,
    amount: m.amount,
  })) || [];

  if (chartData.length === 0) {
    return (
      <div className="glass-card-light p-6 h-64 flex items-center justify-center">
        <p className="text-slate-500 text-sm italic">
          No clear top merchants yet. Upload more transactions to see this view.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card-light p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-slate-800 font-bold text-lg">Top Spending Merchants</h3>
        <p className="text-slate-500 text-sm">Where you spend the most</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData} 
            layout="vertical" 
            margin={{ left: 16, right: 24, top: 5, bottom: 5 }}
          >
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
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
            <Bar dataKey="amount" radius={[0, 6, 6, 0]} barSize={20}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}