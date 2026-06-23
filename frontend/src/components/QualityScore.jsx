export default function QualityScore({ data }) {
  const score = data?.score ?? 0;

  return (
    <div className="card">
      <h2 className="section-title">Project Quality Score</h2>
      <div className="flex items-center gap-8">
        <div className="score-ring border-github-blue text-github-blue">{score}/100</div>
        <div className="flex-1 space-y-3">
          {data?.breakdown && Object.entries(data.breakdown).map(([key, val]) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="capitalize text-gray-400">{key}</span>
                <span className="text-white">{val}%</span>
              </div>
              <div className="h-2 rounded-full bg-github-border">
                <div className="h-2 rounded-full bg-github-blue" style={{ width: `${val}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
