import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../features/auth/context/AuthContext.jsx';
import { logout } from '../../features/auth/api.js';
import ReminderPopup from '../../features/reminders/ReminderPopup.jsx';
import WaterReminder from '../../features/reminders/WaterReminder.jsx';

const links = [['/', '🏠 Dashboard'], ['/water', '💧 Water'], ['/exercise', '🏋️ Exercise'],
  ['/steps', '👟 Steps'], ['/diet', '🥗 Diet'], ['/reminders', '⏰ Reminders'], ['/profile', '👤 Profile']];

export default function AppLayout() {
  const { user, setUser } = useAuth();
  return (
    <>
      <header className="topbar">
        <div className="brand">FIT LIFE</div>
        <span className="username">👤 {user.name}</span>
        <button onClick={() => logout().then(() => setUser(null))}>Log out</button>
      </header>
      <div className="shell">
        <nav className="sidebar">
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <main><Outlet /></main>
      </div>
      <ReminderPopup />
      <WaterReminder />
    </>
  );
}