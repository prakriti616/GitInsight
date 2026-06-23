export default function PortfolioGenerator({ portfolio }) {
  if (!portfolio) return null;

  return (
    <div className="card">
      <h2 className="section-title">AI Portfolio Generator</h2>
      <p className="mb-4 leading-relaxed text-gray-300">{portfolio.aboutMe}</p>

      {portfolio.achievements?.length > 0 && (
        <div className="mb-4">
          <h3 className="mb-2 text-sm font-medium text-gray-400">Achievements</h3>
          <ul className="list-inside list-disc text-sm text-gray-300">
            {portfolio.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {portfolio.projects?.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-400">Featured Projects</h3>
          <div className="space-y-2">
            {portfolio.projects.slice(0, 4).map((p) => (
              <div key={p.name} className="rounded-lg border border-github-border bg-github-dark p-3">
                <a href={p.url} target="_blank" rel="noreferrer" className="font-medium text-github-blue hover:underline">
                  {p.name}
                </a>
                <p className="text-sm text-gray-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
