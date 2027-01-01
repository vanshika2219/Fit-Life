import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { login, register } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage({ mode }) {
  const { user, setUser } = useAuth();
  const [error, setError] = useState('');
  const isRegister = mode === 'register';
  if (user) return <Navigate to="/" />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await (isRegister ? register(data) : login(data));
      setUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>FIT LIFE</h1>
      {isRegister && <input name="name" placeholder="Name" minLength={2} required />}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" minLength={isRegister ? 8 : 1} required />
      {error && <p className="error">{error}</p>}
      <button>{isRegister ? 'Create account' : 'Log in'}</button>
      <Link to={isRegister ? '/login' : '/register'}>
        {isRegister ? 'I already have an account' : 'Create an account'}
      </Link>
    </form>
  );
}