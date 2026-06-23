export default function ResumeBullets({ bullets }) {
  if (!bullets?.length) return null;

  return (
    <div className="card">
      <h2 className="section-title">Resume Bullet Generator</h2>
      <ul className="space-y-3">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex gap-3 text-sm text-gray-300">
            <span className="mt-1 text-github-accent">•</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
