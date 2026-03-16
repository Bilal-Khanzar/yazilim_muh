import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFinanceData } from "../context/FinanceDataContext.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import SpendingPieChart from "../components/SpendingPieChart.jsx";
import SpendingLineChart from "../components/SpendingLineChart.jsx";
import TopMerchantsBar from "../components/TopMerchantsBar.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import InsightsPanel from "../components/InsightsPanel.jsx";

function DashboardPage() {
  const { data } = useFinanceData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!data) {
      navigate("/");
    }
  }, [data, navigate]);

  if (!data) {
    return null;
  }

  const { summary, charts, transactions, insights } = data;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <header className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              Financial Dashboard
            </h1>
            <p className="text-slate-400 text-sm">
              A high-level overview of your recent spending and income.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            Upload another statement
          </button>
        </header>

        <SummaryCards summary={summary} />

        <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)] gap-6">
          <div className="space-y-6">
            <div className="glass-card-soft p-4 md:p-6">
              <h2 className="text-sm font-medium text-slate-100 mb-4">
                Spending by category
              </h2>
              <SpendingPieChart data={charts.spending_by_category} />
            </div>

            <div className="glass-card-soft p-4 md:p-6">
              <h2 className="text-sm font-medium text-slate-100 mb-4">
                Spending over time
              </h2>
              <SpendingLineChart data={charts.spending_over_time} />
            </div>

            <div className="glass-card-soft p-4 md:p-6">
              <h2 className="text-sm font-medium text-slate-100 mb-4">
                Top spending merchants
              </h2>
              <TopMerchantsBar data={charts.top_merchants} />
            </div>
          </div>

          <aside className="space-y-6">
            <InsightsPanel insights={insights} />
            <TransactionTable transactions={transactions} />
          </aside>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;

