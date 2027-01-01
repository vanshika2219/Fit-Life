import { Link } from 'react-router-dom';
import { api } from '../../lib/apiClient.js';
import { today } from '../../lib/date.js';
import { useDay } from '../../hooks/useDay.js';

const load = (date) => api.get('/steps', { params: { date } });

export default function StepsPage() {
  const { data, error, save } = useDay(load);

  function handleSubmit(e) {
    e.preventDefault();
    const count = Number(new FormData(e.target).get('count'));
    save(api.put('/steps', { date: today(), count }));
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Steps</h1>
      <h2>{data?.count ?? 0} steps today</h2>
      <input name="count" type="number" min={0} max={100000} placeholder="Today's total" required />
      <button>Save</button>
      {error && <p className="error">{error}</p>}
      <Link to="/">Back</Link>
    </form>
  );
}