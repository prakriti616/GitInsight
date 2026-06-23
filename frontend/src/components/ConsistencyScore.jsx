export default function ConsistencyScore({ data }) {
  const score = data?.score ?? 0;
  const color = score >= 80 ? 'border-github-accent text-github-accent' : score >= 50 ? 'border-yellow-500 text-yellow-500' : 'border-red-500 text-red-500';

  return (
    <div className="card">
      <h2 className="section-title">Coding Consistency Score</h2>
      <div className="flex items-center gap-8">
        <div className={`score-ring ${color}`}>{score}/100</div>
        <div className="flex-1 space-y-3">
          {data?.breakdown && Object.entries(data.breakdown).map(([key, val]) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="capitalize text-gray-400">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-white">{val}%</span>
              </div>
              <div className="h-2 rounded-full bg-github-border">
                <div className="h-2 rounded-full bg-github-accent" style={{ width: `${val}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
