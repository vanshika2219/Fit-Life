import { useState } from 'react';
import { useAuth } from '../auth/context/AuthContext.jsx';
import { today } from '../../lib/date.js';
import { types, loadReminders, saveReminders, loadHours, saveHours, timeNow } from './storage.js';

export default function RemindersPage() {
  const { user } = useAuth();
  const [list, setList] = useState(() => loadReminders(user.email));
  const [hours, setHours] = useState(() => loadHours(user.email));

  function update(next) {
    saveReminders(user.email, next);
    setList(next);
  }

  function changeHours(key, value) {
    if (!value) return;
    const next = { ...hours, [key]: value };
    saveHours(user.email, next);
    setHours(next);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { type, time } = Object.fromEntries(new FormData(e.target));
    const lastShown = time < timeNow() ? today() : '';
    update([...loadReminders(user.email), { id: Date.now(), type, time, lastShown }]);
    if ('Notification' in window) Notification.requestPermission();
  }

  return (
    <div className="card">
      <h1>Daily reminders</h1>
      <label>Wake-up time
        <input type="time" value={hours.wake} onChange={(e) => changeHours('wake', e.target.value)} />
      </label>
      <label>Bedtime (before midnight)
        <input type="time" value={hours.sleep} onChange={(e) => changeHours('sleep', e.target.value)} />
      </label>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <select name="type">
          <option value="walk">Walk</option>
          <option value="eat">Meal</option>
          <option value="exercise">Exercise</option>
        </select>
        <input name="time" type="time" required />
        <button>Add reminder</button>
      </form>
      {[...list].sort((a, b) => a.time.localeCompare(b.time)).map((r) => (
        <section key={r.id}>
          <p>{r.time}: {types[r.type]}</p>
          <button onClick={() => update(loadReminders(user.email).filter((x) => x.id !== r.id))}>Delete</button>
        </section>
      ))}
    </div>
  );
}