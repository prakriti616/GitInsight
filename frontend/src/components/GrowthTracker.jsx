import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function GrowthTracker({ data }) {
  const chartData = (data || []).map((d) => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    score: d.score,
  }));

  if (!chartData.length) {
    return (
      <div className="card">
        <h2 className="section-title">Developer Growth Tracker</h2>
        <p className="text-sm text-gray-400">
          Re-analyze this profile over time to track score growth.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="section-title">Developer Growth Tracker</h2>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="date" stroke="#8b949e" />
            <YAxis domain={[0, 100]} stroke="#8b949e" />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#238636" strokeWidth={2} dot={{ fill: '#238636' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
