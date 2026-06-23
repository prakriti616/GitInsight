import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#238636', '#58a6ff', '#f78166', '#d2a8ff', '#ffa657', '#79c0ff', '#7ee787'];

export default function TechStackAnalysis({ languages }) {
  if (!languages?.length) {
    return (
      <div className="card">
        <h2 className="section-title">Tech Stack Analysis</h2>
        <p className="text-gray-400">No language data available.</p>
      </div>
    );
  }

  const pieData = languages.map((l) => ({ name: l.name, value: l.percentage }));
  const barData = languages.slice(0, 8);

  return (
    <div className="card">
      <h2 className="section-title">Tech Stack Analysis</h2>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name} ${value}%`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical">
              <XAxis type="number" domain={[0, 100]} stroke="#8b949e" />
              <YAxis type="category" dataKey="name" width={80} stroke="#8b949e" />
              <Tooltip />
              <Bar dataKey="percentage" fill="#58a6ff" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
