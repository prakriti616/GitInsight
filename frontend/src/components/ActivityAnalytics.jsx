export default function ActivityAnalytics({ heatmap, consistency }) {
  return (
    <div className="card">
      <h2 className="section-title">Activity Analytics</h2>
      <div className="grid gap-4 sm:grid-cols-4">
        <Metric label={`${heatmap?.year} Contributions`} value={heatmap?.totalContributions ?? 0} />
        <Metric label="Active Days" value={heatmap?.activeDays ?? 0} />
        <Metric label="Consistency" value={`${heatmap?.consistencyScore ?? 0}%`} />
        <Metric label="Coding Score" value={`${consistency?.score ?? 0}/100`} />
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg border border-github-border bg-github-dark p-4 text-center">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  );
}
