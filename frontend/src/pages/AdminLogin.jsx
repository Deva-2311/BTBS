import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await api.post('/auth/admin-login', form);
      login(data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{ maxWidth: 440, marginTop: 80 }}>
      <div className="card">
        <div style={{ textAlign:'center', marginBottom:24 }}>
          <div style={{ fontSize:'3rem', marginBottom:12 }}>🛡️</div>
          <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Admin Portal</h1>
          <p className="page-subtitle">BTBS Administration Panel</p>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Admin Username</label>
            <input name="username" placeholder="admin" value={form.username} onChange={change} required id="input-username" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Admin password" value={form.password} onChange={change} required id="input-password" />
          </div>
          <button type="submit" className="btn btn-accent btn-full" disabled={loading} id="btn-admin-login">
            {loading ? '⏳ Authenticating...' : '🔑 Admin Login'}
          </button>
        </form>
        <div style={{ marginTop:16, padding:'12px', background:'rgba(245,158,11,0.1)', borderRadius:8, border:'1px solid rgba(245,158,11,0.3)', fontSize:'0.8rem', color:'#9090BB', textAlign:'center' }}>
          Default: username = <strong>admin</strong> / password = <strong>Admin@123</strong>
        </div>
      </div>
    </div>
  );
}
