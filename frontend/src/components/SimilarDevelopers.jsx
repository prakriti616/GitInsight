export default function SimilarDevelopers({ developers }) {
  if (!developers?.length) {
    return (
      <div className="card">
        <h2 className="section-title">Similar Developer Finder</h2>
        <p className="text-sm text-gray-400">
          Analyze more profiles to discover developers with similar tech stacks.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="section-title">Similar Developer Finder</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {developers.map((dev) => (
          <div key={dev.username} className="flex items-center gap-3 rounded-lg border border-github-border bg-github-dark p-4">
            {dev.avatar && (
              <img src={dev.avatar} alt={dev.username} className="h-10 w-10 rounded-full" />
            )}
            <div>
              <p className="font-medium text-white">@{dev.username}</p>
              <p className="text-sm text-github-accent">{dev.similarity}% similar</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
