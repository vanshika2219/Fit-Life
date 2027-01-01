import { Link } from 'react-router-dom';
import { api } from '../../lib/apiClient.js';
import { today } from '../../lib/date.js';
import { useDay } from '../../hooks/useDay.js';

const load = (date) => api.get('/hydration', { params: { date } });

export default function HydrationPage() {
  const { data, error, save } = useDay(load);
  return (
    <div className="card">
      <h1>Water</h1>
      <h2>{data?.totalMl ?? 0} ml today</h2>
      {[150, 250, 500].map((amountMl) => (
        <button key={amountMl} onClick={() => save(api.post('/hydration', { date: today(), amountMl }))}>
          Add {amountMl} ml
        </button>
      ))}
      {error && <p className="error">{error}</p>}
      <Link to="/">Back</Link>
    </div>
  );
}