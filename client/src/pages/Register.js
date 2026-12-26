import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try { await register(form.name, form.email, form.password); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Could not create your account.'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Create account</h2>
      <input required placeholder="Full name" value={form.name} onChange={set('name')} />
      <input type="email" required placeholder="name@email.com" value={form.email} onChange={set('email')} />
      <input type="password" required minLength="6" placeholder="Password (6+ characters)" value={form.password} onChange={set('password')} />
      {error && <p className="err">{error}</p>}
      <button className="btn">Create account</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
