export default function StrengthsWeaknesses({ strengths, weaknesses }) {
  return (
    <div className="card">
      <h2 className="section-title">Strengths & Weaknesses</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-medium text-github-accent">Strengths</h3>
          <ul className="space-y-2">
            {(strengths || []).map((s) => (
              <li key={s} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="text-github-accent">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium text-yellow-400">Weaknesses</h3>
          <ul className="space-y-2">
            {(weaknesses || []).map((w) => (
              <li key={w} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="text-yellow-400">!</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
