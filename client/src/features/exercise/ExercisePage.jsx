import { Link } from 'react-router-dom';
import { api } from '../../lib/apiClient.js';
import { today } from '../../lib/date.js';
import { useDay } from '../../hooks/useDay.js';

const load = (date) => api.get('/exercise', { params: { date } });

export default function ExercisePage() {
  const { data, error, save } = useDay(load);

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    save(api.post('/exercise', { date: today(), type: form.get('type'), minutes: Number(form.get('minutes')) }));
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Exercise</h1>
      <h2>{data?.totalMinutes ?? 0} min today</h2>
      <input name="type" placeholder="Type, e.g. Walking" minLength={2} required />
      <input name="minutes" type="number" min={1} max={300} placeholder="Minutes" required />
      <button>Add</button>
      {data?.entries.map((e) => <p key={e._id}>{e.type}: {e.minutes} min</p>)}
      {error && <p className="error">{error}</p>}
      <Link to="/">Back</Link>
    </form>
  );
}