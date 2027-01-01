import { useState } from 'react';
import { api } from '../../lib/apiClient.js';
import { useAuth } from '../auth/context/AuthContext.jsx';

const mealOptions = ['Breakfast', 'Mid-morning snack', 'Lunch', 'Evening snack', 'Dinner'];

const nutrients = [['calories', 'Calories', 'kcal'], ['proteinG', 'Protein', 'g'], ['carbsG', 'Carbs', 'g'],
  ['fatG', 'Fat', 'g'], ['fibreG', 'Fibre', 'g'], ['ironMg', 'Iron', 'mg'], ['calciumMg', 'Calcium', 'mg'],
  ['vitaminCMg', 'Vitamin C', 'mg'], ['b12Mcg', 'B12', 'mcg']];

const show = (get) => nutrients
  .map(([key, label, unit]) => `${label} ${Math.round(get(key) * 10) / 10} ${unit}`)
  .join(' · ');

export default function DietPage() {
  const { user } = useAuth();
  const storageKey = `diet:${user.email}`;
  const [plan, setPlan] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved?.days ? saved : null;
    } catch {
      return null;
    }
  });
  const [day, setDay] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const data = Object.fromEntries(form);
    data.mealTimes = form.getAll('mealTimes');
    if (data.mealTimes.length < 2) return setError('Choose at least 2 meals');

    setLoading(true);
    setError('');
    try {
      const res = await api.post('/diet', data);
      setPlan(res.data);
      setDay(0);
      localStorage.setItem(storageKey, JSON.stringify(res.data));
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    } finally {
      setLoading(false);
    }
  }

  function handleReset(e) {
    if (plan && !window.confirm('Clear your current diet chart?')) return e.preventDefault();
    localStorage.removeItem(storageKey);
    setPlan(null);
    setDay(0);
    setError('');
  }

  const selected = plan?.days[day];

  return (
    <div className="card">
      <h1>Weekly diet plan</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <select name="dietType" defaultValue="" required>
          <option value="" disabled>Diet type</option>
          <option value="veg">Vegetarian</option>
          <option value="eggetarian">Eggetarian</option>
          <option value="nonveg">Non-vegetarian</option>
          <option value="vegan">Vegan</option>
        </select>
        <input name="cuisine" placeholder="Cuisine you prefer" minLength={2} maxLength={50} required />
        <input name="likes" placeholder="Foods you like" maxLength={200} />
        <input name="dislikes" placeholder="Foods you dislike" maxLength={200} />
        <input name="allergies" placeholder="Allergies" maxLength={200} />

        <fieldset className="meal-times">
          <legend>Which meals do you want? (at least 2)</legend>
          {mealOptions.map((meal) => (
            <label key={meal}>
              <input type="checkbox" name="mealTimes" value={meal}
                defaultChecked={['Breakfast', 'Lunch', 'Dinner'].includes(meal)} />
              {meal}
            </label>
          ))}
        </fieldset>

        <button disabled={loading}>{loading ? 'Generating your week...' : 'Generate weekly plan'}</button>
        <button type="reset" disabled={loading} onClick={handleReset}>🔄 Reset</button>
      </form>

      {error && <p className="error">{error}</p>}

      {selected && (
        <>
          <select value={day} onChange={(e) => setDay(Number(e.target.value))}>
            {plan.days.map((d, i) => <option key={d.day} value={i}>{d.day}</option>)}
          </select>
          <section>
            <h3>{selected.day} total</h3>
            <p>{show((key) => selected.meals.reduce((sum, m) => sum + (Number(m[key]) || 0), 0))}</p>
          </section>
          {selected.meals.map((m, i) => (
            <section key={i}>
              <h3>{m.meal}: {m.dish}</h3>
              <p>{m.portion}</p>
              <p><small>{m.ingredients?.join(', ')}</small></p>
              <p><small>{show((key) => Number(m[key]) || 0)}</small></p>
            </section>
          ))}
          <p className="error">
            Nutrient values are AI estimates. Check ingredients for allergens, and ask a doctor
            or dietitian about medical needs or supplements.
          </p>
        </>
      )}
    </div>
  );
}