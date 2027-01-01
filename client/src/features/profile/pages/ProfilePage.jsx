import { useEffect, useState } from 'react';
import { getProfile, saveProfile } from '../api.js';

const numbers = [
  ['age', 'Age', 18, 100],
  ['heightCm', 'Height (cm)', 100, 250],
  ['weightKg', 'Weight (kg)', 30, 300],
];
const choices = [
  ['sex', 'Sex', ['female', 'male']],
  ['activityLevel', 'Activity level', ['low', 'moderate', 'high']],
  ['goal', 'Weight goal', ['lose', 'maintain', 'gain']],
];
const fields = [...numbers, ...choices];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getProfile()
      .then((res) => {
        const loaded = res.data.user;
        setUser(loaded);
        setEditing(fields.some(([key]) => !loaded.profile?.[key]));
      })
      .catch(() => setMessage('Could not load your profile'));
  }, []);

  if (!user) return <p>{message || 'Loading...'}</p>;

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const profile = {};
    for (const [key] of numbers) profile[key] = Number(form.get(key));
    for (const [key] of choices) profile[key] = form.get(key);
    try {
      const res = await saveProfile({ profile });
      setUser(res.data.user);
      setEditing(false);
      setMessage('Saved!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save');
    }
  }

  const goals = (
    <section>
      <h3>Your daily goals</h3>
      <p>💧 Water: {user.goals.waterMl} ml</p>
      <p>🏋️ Exercise: {user.goals.exerciseMinutes} min</p>
      <p>👟 Steps: {user.goals.steps}</p>
    </section>
  );

  if (!editing) {
    return (
      <div className="card">
       
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        <section>
          {fields.map(([key, label]) => <p key={key}>{label}: <b>{user.profile?.[key]}</b></p>)}
        </section>
        {goals}
        {message && <p>{message}</p>}
        <button type="button" className="edit-icon" title="Edit profile" aria-label="Edit profile"
  onClick={() => { setEditing(true); setMessage(''); }}>✏️</button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Edit profile</h1>
      {numbers.map(([key, label, min, max]) => (
        <label key={key}>
          {label}
          <input name={key} type="number" step={key === 'age' ? 1 : 'any'}
            min={min} max={max} defaultValue={user.profile?.[key]} required />
        </label>
      ))}
      {choices.map(([key, label, options]) => (
        <label key={key}>
          {label}
          <select name={key} defaultValue={user.profile?.[key] || ''} required>
            <option value="" disabled>Select</option>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
      {message && <p className="error">{message}</p>}
      <button>Save</button>
      <button type="button" onClick={() => { setEditing(false); setMessage(''); }}>Cancel</button>
    </form>
  );
}