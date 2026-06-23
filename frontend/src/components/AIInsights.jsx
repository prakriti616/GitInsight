export default function AIInsights({ aiPowered }) {
  return (
    <div className="card">
      <h2 className="section-title">AI Insights</h2>
      <div className="space-y-4">
        <Insight
          title="Developer Personality Engine"
          desc="Role classification based on repositories, languages, and project types."
        />
        <Insight
          title="Career Path Analysis"
          desc="AI evaluates seniority, strengths, weaknesses, and learning recommendations."
        />
        <Insight
          title="Portfolio Generation"
          desc="Auto-generated professional bio, skills, and project highlights."
        />
        <div className={`rounded-lg border p-3 text-sm ${aiPowered ? 'border-github-accent/50 bg-github-accent/10 text-github-accent' : 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400'}`}>
          {aiPowered
            ? 'Powered by AI (Gemini / OpenAI)'
            : 'Using rule-based fallbacks — add GEMINI_API_KEY or OPENAI_API_KEY for AI insights'}
        </div>
      </div>
    </div>
  );
}

function Insight({ title, desc }) {
  return (
    <div className="rounded-lg border border-github-border bg-github-dark p-3">
      <p className="font-medium text-white">{title}</p>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  );
}
