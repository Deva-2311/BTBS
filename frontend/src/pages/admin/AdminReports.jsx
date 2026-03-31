import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function AdminReports() {
  const [daily,   setDaily]   = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [busWise, setBusWise] = useState([]);
  const [tab,     setTab]     = useState('daily');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/reports/daily'),
      api.get('/reports/revenue'),
      api.get('/reports/bus-wise'),
    ]).then(([d, r, b]) => {
      setDaily(d.data); setRevenue(r.data); setBusWise(b.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"/> Loading reports...</div>;

  const tabs = [
    { id:'daily',   label:'📅 Daily Bookings' },
    { id:'revenue', label:'💰 Revenue by Method' },
    { id:'buswise', label:'🚌 Bus-wise Report' },
  ];

  return (
    <div className="page">
      <h1 className="page-title">📊 Reports</h1>
      <p className="page-subtitle">Business analytics and booking insights</p>

      <div style={{ display:'flex', gap:10, marginBottom:24, flexWrap:'wrap' }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`btn ${tab===t.id ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab(t.id)}
            id={`tab-${t.id}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'daily' && (
        <div className="card">
          <h3 style={{ marginBottom:16 }}>Daily Booking Report (Last 30 days)</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Total Bookings</th><th>Revenue (₹)</th></tr></thead>
              <tbody>
                {daily.map((d) => (
                  <tr key={d.date} id={`daily-row-${d.date}`}>
                    <td>{new Date(d.date).toLocaleDateString('en-IN', { dateStyle:'medium' })}</td>
                    <td><span className="badge badge-purple">{d.total_bookings}</span></td>
                    <td style={{ color:'var(--success)', fontWeight:600 }}>₹{(+d.total_revenue||0).toLocaleString()}</td>
                  </tr>
                ))}
                {daily.length === 0 && <tr><td colSpan={3} style={{ textAlign:'center', color:'var(--text-muted)', padding:30 }}>No data yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'revenue' && (
        <div className="card">
          <h3 style={{ marginBottom:16 }}>Revenue by Payment Method</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Payment Method</th><th>Transactions</th><th>Total Revenue (₹)</th></tr></thead>
              <tbody>
                {revenue.map((r) => (
                  <tr key={r.method} id={`rev-row-${r.method}`}>
                    <td>
                      {r.method === 'UPI' ? '📱' : r.method === 'Card' ? '💳' : r.method === 'NetBanking' ? '🏦' : '👜'} {r.method}
                    </td>
                    <td>{r.count}</td>
                    <td style={{ color:'var(--success)', fontWeight:700 }}>₹{(+r.total||0).toLocaleString()}</td>
                  </tr>
                ))}
                {revenue.length === 0 && <tr><td colSpan={3} style={{ textAlign:'center', color:'var(--text-muted)', padding:30 }}>No payment data yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'buswise' && (
        <div className="card">
          <h3 style={{ marginBottom:16 }}>Bus-wise Booking Report</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Bus Name</th><th>Bus Number</th><th>Route</th><th>Total Bookings</th><th>Total Revenue (₹)</th></tr></thead>
              <tbody>
                {busWise.map((b, i) => (
                  <tr key={i} id={`buswise-row-${i}`}>
                    <td><strong>{b.bus_name}</strong></td>
                    <td>{b.bus_number}</td>
                    <td style={{ fontSize:'0.85rem' }}>{b.route}</td>
                    <td><span className="badge badge-purple">{b.total_bookings}</span></td>
                    <td style={{ color:'var(--success)', fontWeight:700 }}>₹{(+b.total_revenue||0).toLocaleString()}</td>
                  </tr>
                ))}
                {busWise.length === 0 && <tr><td colSpan={5} style={{ textAlign:'center', color:'var(--text-muted)', padding:30 }}>No booking data yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
