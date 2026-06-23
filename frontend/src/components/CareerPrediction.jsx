export default function CareerPrediction({ personality, career }) {
  return (
    <div className="card">
      <h2 className="section-title">AI Career Predictor</h2>
      <div className="mb-6 rounded-lg border border-github-border bg-github-dark p-4">
        <p className="text-sm text-gray-400">Primary Role</p>
        <p className="text-xl font-bold text-white">{personality?.primaryRole}</p>
        <p className="mt-1 text-github-accent">{personality?.confidence}% confidence</p>
      </div>
      {career && (
        <div className="space-y-3 text-sm">
          <Row label="Current Level" value={career.currentLevel} />
          <Row label="Potential Career" value={career.potentialCareer} />
          <Row label="Reason" value={career.reason} />
          {career.strongestSkills?.length > 0 && (
            <div>
              <p className="text-gray-400">Strongest Skills</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {career.strongestSkills.map((s) => (
                  <span key={s} className="rounded-full bg-github-accent/20 px-3 py-0.5 text-github-accent">{s}</span>
                ))}
              </div>
            </div>
          )}
          {career.recommendedLearning?.length > 0 && (
            <div>
              <p className="text-gray-400">Recommended Learning</p>
              <ul className="mt-1 list-inside list-disc text-gray-300">
                {career.recommendedLearning.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <span className="text-gray-400">{label}: </span>
      <span className="text-white">{value}</span>
    </div>
  );
}
