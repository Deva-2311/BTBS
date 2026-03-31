import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm]   = useState({ full_name:'', email:'', phone:'', password:'', gender:'', date_of_birth:'', address:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await api.post('/auth/register', form);
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      login(data);
      navigate('/search');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{ maxWidth: 520, marginTop: 50 }}>
      <div className="card">
        <h1 className="page-title" style={{ fontSize: '1.8rem' }}>Create Account 🚌</h1>
        <p className="page-subtitle">Join BTBS and start booking tickets instantly</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <input name="full_name" placeholder="Your full name" value={form.full_name} onChange={change} required id="input-name" />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="you@email.com" value={form.email} onChange={change} required id="input-email" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" placeholder="10-digit mobile" value={form.phone} onChange={change} required id="input-phone" />
            </div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Min 6 characters" value={form.password} onChange={change} required id="input-password" />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={change} id="select-gender">
                <option value="">Select</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={change} id="input-dob" />
            </div>
          </div>
          <div className="form-group">
            <label>Address</label>
            <input name="address" placeholder="Your address" value={form.address} onChange={change} id="input-address" />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading} id="btn-register-submit">
            {loading ? '⏳ Registering...' : '✅ Create Account'}
          </button>
        </form>

        <hr className="divider" />
        <p style={{ textAlign:'center', color:'var(--text-muted)', fontSize:'0.9rem' }}>
          Already have an account? <Link to="/login" id="link-login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
