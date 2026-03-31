import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      navigate('/search');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{ maxWidth: 460, marginTop: 80 }}>
      <div className="card">
        <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Welcome Back 👋</h1>
        <p className="page-subtitle">Login to your BTBS account</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="your@email.com" value={form.email} onChange={change} required id="input-email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Your password" value={form.password} onChange={change} required id="input-password" />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading} id="btn-login-submit">
            {loading ? '⏳ Logging in...' : '🔑 Login'}
          </button>
        </form>
        <hr className="divider" />
        <p style={{ textAlign:'center', color:'var(--text-muted)', fontSize:'0.9rem' }}>
          Don&apos;t have an account? <Link to="/register" id="link-register">Register here</Link>
        </p>
        <p style={{ textAlign:'center', marginTop:'10px', color:'var(--text-muted)', fontSize:'0.85rem' }}>
          Are you an admin? <Link to="/admin/login" id="link-admin-login">Admin Login</Link>
        </p>
      </div>
    </div>
  );
}
