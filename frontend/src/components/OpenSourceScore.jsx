export default function OpenSourceScore({ data }) {
  const score = data?.score ?? 0;

  return (
    <div className="card">
      <h2 className="section-title">Open Source Readiness</h2>
      <div className="flex items-center gap-6">
        <div className="score-ring border-purple-500 text-purple-400">{score}/100</div>
        <div className="grid flex-1 grid-cols-2 gap-3 text-sm">
          {data?.breakdown && Object.entries(data.breakdown).map(([key, val]) => (
            <div key={key}>
              <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
              <span className="text-white">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
