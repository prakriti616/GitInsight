const LEVELS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

export default function ContributionHeatmap({ data }) {
  if (!data?.weeks) return null;

  return (
    <div className="card overflow-x-auto">
      <h2 className="section-title">{data.year} Contribution Heatmap</h2>
      <div className="flex gap-1">
        {data.weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => (
              <div
                key={day.date}
                className="heatmap-cell"
                style={{ backgroundColor: LEVELS[day.level] }}
                title={`${day.date}: ${day.count} events`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-400">
        Consistency Score: <span className="font-semibold text-github-accent">{data.consistencyScore}%</span>
        {' '}(Active Days / Total Days)
      </p>
    </div>
  );
}
