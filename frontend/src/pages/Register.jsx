import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from '../components/Logo.jsx';
import { errorMessage } from '../utils/format.js';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await register({ ...form, username: form.username.trim(), email: form.email.trim() });
      navigate('/', { replace: true });
    } catch (err) {
      setError(errorMessage(err, 'Could not create your account.'));
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-brand"><Logo size={46} /></div>
        <h1>Create account</h1>
        <p className="muted">Start organizing your tasks.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <label className="field"><span>Username *</span>
          <input required autoFocus value={form.username} onChange={set('username')} autoComplete="username" />
        </label>
        <label className="field"><span>Email</span>
          <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        </label>
        <div className="field-row">
          <label className="field"><span>First name</span>
            <input value={form.first_name} onChange={set('first_name')} autoComplete="given-name" />
          </label>
          <label className="field"><span>Last name</span>
            <input value={form.last_name} onChange={set('last_name')} autoComplete="family-name" />
          </label>
        </div>
        <label className="field"><span>Password * (min. 6 characters)</span>
          <input required type="password" minLength={6} value={form.password} onChange={set('password')} autoComplete="new-password" />
        </label>
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Creating…' : 'Register'}</button>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
