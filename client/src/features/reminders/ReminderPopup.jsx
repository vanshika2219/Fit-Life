import { useEffect, useState } from 'react';
import { useAuth } from '../auth/context/AuthContext.jsx';
import { today } from '../../lib/date.js';
import { types, loadReminders, saveReminders, timeNow } from './storage.js';

export default function ReminderPopup() {
  const { user } = useAuth();
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    function check() {
      const list = loadReminders(user.email);
      const due = list.filter((r) => r.time <= timeNow() && r.lastShown !== today());
      if (!due.length) return;
      due.forEach((r) => {
        r.lastShown = today();
        try {
          if (Notification.permission === 'granted') new Notification(types[r.type]);
        } catch { /* notifications not supported */ }
      });
      saveReminders(user.email, list);
      setQueue((q) => [...q, ...due]);
    }
    check();
    const timer = setInterval(check, 20000);
    return () => clearInterval(timer);
  }, [user.email]);

  if (!queue.length) return null;
  return (
    <div className="overlay">
      <div className="card">
        <h2>{types[queue[0].type]}</h2>
        <button onClick={() => setQueue((q) => q.slice(1))}>OK</button>
      </div>
    </div>
  );
}