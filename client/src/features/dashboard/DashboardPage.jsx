import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ReferenceLine, CartesianGrid, ResponsiveContainer } from 'recharts';
import { api } from '../../lib/apiClient.js';
import { today } from '../../lib/date.js';
import { useAuth } from '../auth/context/AuthContext.jsx';

const items = [
  ['water', 'Water', 'ml', '#0ea5e9', '💧', '/water'],
  ['exercise', 'Exercise', 'min', '#f97316', '🏋️', '/exercise'],
  ['steps', 'Steps', 'steps', '#10b981', '👟', '/steps'],
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [days, setDays] = useState(null);
  const [error, setError] = useState('');

  const load = () => {
    const start = new Date();
    start.setDate(start.getDate() - 6);
    return api.get('/progress', { params: { from: start.toLocaleDateString('en-CA'), to: today() } })
      .then((res) => setDays(res.data.days))
      .catch(() => setError('Could not load your progress'));
  };
  useEffect(() => { load(); }, []);

  if (!days) return <p>{error || 'Loading...'}</p>;
  const now = days.at(-1);
  const score = Math.round(items.reduce((sum, [key]) => sum + Math.min(now[key].percent, 100), 0) / 3);
  const chart = days.map((d) => ({ date: d.date.slice(5), Water: d.water.percent, Exercise: d.exercise.percent, Steps: d.steps.percent }));
  const addWater = () => api.post('/hydration', { date: today(), amountMl: 250 })
    .then(load).catch(() => setError('Could not add water'));

  return (
    <>
      <header className="hero">
        <div>
          <small>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</small>
          <h1>Hello, {user.name} 👋</h1>
          <p>{score === 100 ? 'All goals reached today!' : 'Small steps count. Keep going!'}</p>
          <button onClick={addWater}>+ 250 ml water</button>
        </div>
        <div className="score"><strong>{score}%</strong><span>today</span></div>
      </header>
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {items.map(([key, label, unit, color, icon, path]) => (
          <Link className="tile" to={path} key={key}>
            <div className="ring" style={{ background: `conic-gradient(${color} ${Math.min(now[key].percent, 100)}%, var(--track) 0)` }}>
              <span>{icon}<b>{now[key].percent}%</b></span>
            </div>
            <h3>{label}</h3>
            <p>{now[key].actual} / {now[key].goal} {unit}</p>
          </Link>
        ))}
      </div>

      <div className="tile">
        <h3>Your week</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chart}>
            <CartesianGrid strokeDasharray="4" vertical={false} stroke="var(--line)" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} />
            <YAxis unit="%" axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'transparent' }} />
            <Legend />
            <ReferenceLine y={100} stroke="#94a3b8" strokeDasharray="6" />
            {items.map(([key, label, , color]) => <Bar key={key} dataKey={label} fill={color} radius={[8, 8, 0, 0]} />)}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}