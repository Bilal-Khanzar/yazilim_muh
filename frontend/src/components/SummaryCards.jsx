import React from 'react';

// Para birimi formatlayıcı
const formatCurrency = (n) => {
  if (n == null) return "$0";
  return new Intl.NumberFormat("en-US", { 
    style: "currency", 
    currency: "USD",
    maximumFractionDigits: 0 
  }).format(n);
};

// Senin özel Card bileşenin
const Card = ({ icon, label, value, color, subLabel }) => (
  <div className={`glass-card p-5 flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-200 border border-white/5 shadow-lg`}>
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
  // Veri gelene kadar boş kalmaması için varsayılan değerler
  const { 
    total_income = 0, 
    total_expenses = 0, 
    net_balance = 0, 
    largest_category = "N/A", 
    transaction_count = 0 
  } = data || {};

  const isPositive = net_balance >= 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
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