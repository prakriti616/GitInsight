export default function SkillsExtraction({ skills }) {
  if (!skills || !Object.keys(skills).length) return null;

  return (
    <div className="card">
      <h2 className="section-title">Skill Extraction</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="rounded-lg border border-github-border bg-github-dark p-4">
            <h3 className="mb-2 font-medium text-github-blue">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span key={skill} className="rounded-md bg-github-border px-2 py-1 text-xs text-gray-300">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
