import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/summary')
      .then(({ data }) => setSummary(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"/> Loading dashboard...</div>;

  const stats = [
    { icon:'🎫', label:'Total Bookings',  value: summary?.total || 0,         color:'#6C63FF' },
    { icon:'✅', label:'Confirmed',        value: summary?.confirmed || 0,     color:'#10B981' },
    { icon:'❌', label:'Cancelled',        value: summary?.cancelled || 0,     color:'#EF4444' },
    { icon:'💰', label:'Total Revenue',    value: `₹${(summary?.total_revenue||0).toLocaleString()}`, color:'#F59E0B' },
  ];

  const quickLinks = [
    { to:'/admin/buses',     icon:'🚌', label:'Manage Buses' },
    { to:'/admin/routes',    icon:'🗺️',  label:'Manage Routes' },
    { to:'/admin/schedules', icon:'📅', label:'Manage Schedules' },
    { to:'/admin/reports',   icon:'📊', label:'View Reports' },
  ];

  return (
    <div className="page">
      <h1 className="page-title">🛡️ Admin Dashboard</h1>
      <p className="page-subtitle">Welcome back, {user?.name} — BTBS Management Panel</p>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {stats.map((s) => (
          <div className="stat-card" key={s.label} id={`stat-${s.label.toLowerCase().replace(/ /g,'-')}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {quickLinks.map((l) => (
          <Link to={l.to} key={l.to} id={`admin-link-${l.label.toLowerCase().replace(/ /g,'-')}`} style={{ textDecoration:'none' }}>
            <div className="card" style={{ textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:12 }}>{l.icon}</div>
              <div style={{ fontWeight:600 }}>{l.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Info */}
      <div className="card" style={{ background:'rgba(108,99,255,0.08)', border:'1px solid rgba(108,99,255,0.25)' }}>
        <h3 style={{ marginBottom:12, color:'var(--primary-light)' }}>📘 DBMS Project Info</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, fontSize:'0.9rem', color:'var(--text-muted)' }}>
          <div><strong>Tech Stack:</strong> PostgreSQL · NestJS · React</div>
          <div><strong>Project:</strong> Bus Ticket Booking System (BTBS)</div>
          <div><strong>Tables:</strong> 12 normalized tables (3NF)</div>
          <div><strong>Features:</strong> Triggers, Views, Functions, Indexes</div>
        </div>
      </div>
    </div>
  );
}
