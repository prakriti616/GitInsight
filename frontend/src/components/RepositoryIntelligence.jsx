export default function RepositoryIntelligence({ data, repos }) {
  return (
    <div className="card">
      <h2 className="section-title">Repository Intelligence</h2>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {data?.mostPopular && (
          <Highlight label="Most Popular" name={data.mostPopular.name} stat={`${data.mostPopular.stars} stars`} />
        )}
        {data?.mostActive && (
          <Highlight label="Most Active" name={data.mostActive.name} stat={`${data.mostActive.commits} commits`} />
        )}
        {data?.largestProject && (
          <Highlight label="Largest Project" name={data.largestProject.name} stat={`~${data.largestProject.loc.toLocaleString()} LOC`} />
        )}
      </div>

      {data?.deadProjects?.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-2 text-sm font-medium text-yellow-400">Dead Projects (no commits in 6 months)</h3>
          <div className="flex flex-wrap gap-2">
            {data.deadProjects.slice(0, 8).map((p) => (
              <span key={p.name} className="rounded-md border border-yellow-500/30 bg-yellow-500/10 px-2 py-1 text-xs text-yellow-400">
                {p.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-github-border text-gray-400">
              <th className="pb-2 pr-4">Repository</th>
              <th className="pb-2 pr-4">Language</th>
              <th className="pb-2 pr-4">Stars</th>
              <th className="pb-2 pr-4">Forks</th>
              <th className="pb-2">Commits</th>
            </tr>
          </thead>
          <tbody>
            {repos?.slice(0, 10).map((r) => (
              <tr key={r.name} className="border-b border-github-border/50">
                <td className="py-2 pr-4">
                  <a href={r.htmlUrl} target="_blank" rel="noreferrer" className="text-github-blue hover:underline">
                    {r.name}
                  </a>
                </td>
                <td className="py-2 pr-4 text-gray-400">{r.language || '—'}</td>
                <td className="py-2 pr-4">{r.stars}</td>
                <td className="py-2 pr-4">{r.forks}</td>
                <td className="py-2">{r.commits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Highlight({ label, name, stat }) {
  return (
    <div className="rounded-lg border border-github-border bg-github-dark p-4">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-semibold text-white">{name}</p>
      <p className="text-sm text-github-accent">{stat}</p>
    </div>
  );
}
