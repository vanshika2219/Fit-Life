import { useEffect, useState } from 'react';
import { api } from '../../lib/apiClient.js';
import { today } from '../../lib/date.js';
import { useAuth } from '../auth/context/AuthContext.jsx';
import { loadHours, timeNow } from './storage.js';

const minutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

export default function WaterReminder() {
  const { user } = useAuth();
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    async function check() {
      const { wake, sleep } = loadHours(user.email);
      if (timeNow() < wake || timeNow() > sleep) return;
      try {
        const [me, water] = await Promise.all([
          api.get('/users/me'),
          api.get('/hydration', { params: { date: today() } }),
        ]);
        const goal = me.data.user.goals.waterMl;
        const left = goal - water.data.totalMl;
        if (left <= 0) return setAmount(0);

        const interval = (minutes(sleep) - minutes(wake)) / Math.ceil(goal / 250);
        const key = `waterLast:${user.email}`;
        if (Date.now() - Number(localStorage.getItem(key)) < interval * 60000) return;
        localStorage.setItem(key, Date.now());
        setAmount(Math.min(250, left));
        if (window.Notification?.permission === 'granted') new Notification(`💧 Drink ${Math.min(250, left)} ml`);
      } catch { /* try again on the next check */ }
    }
    check();
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, [user.email]);

  if (!amount) return null;

  const drank = () => api.post('/hydration', { date: today(), amountMl: amount })
    .then(() => setAmount(0));

  return (
    <div className="overlay">
      <div className="card">
        <h2>💧 Time to drink {amount} ml</h2>
        <button onClick={drank}>I drank it</button>
        <button onClick={() => setAmount(0)}>Not now</button>
      </div>
    </div>
  );
}