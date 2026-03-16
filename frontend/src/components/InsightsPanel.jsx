function renderInsight(text) {
  // Parse **bold** segments
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="text-blue-700">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function InsightsPanel({ insights }) {
  if (!insights?.length) {
    return (
      <div className="glass-card-soft p-4 space-y-3">
        <h2 className="text-sm font-medium text-slate-100">AI-style insights</h2>
        <p className="text-xs text-slate-500">
          Upload a statement to see personalized spending insights.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card-soft p-4 space-y-3">
      <h2 className="text-sm font-medium text-slate-100">AI-style insights</h2>
      <div className="space-y-2">
        {insights.map((insight, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-xs text-slate-100/90"
          >
            {renderInsight(insight)}
          </div>
        ))}
      </div>
    </div>
  );
}
