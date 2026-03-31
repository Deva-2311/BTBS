import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function BusList() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const source = params.get('source');
  const destination = params.get('destination');
  const date = params.get('date');

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!source || !destination || !date) return;
    api.get(`/schedules?source=${source}&destination=${destination}&date=${date}`)
      .then(({ data }) => setBuses(data))
      .catch(() => setError('Failed to load buses'))
      .finally(() => setLoading(false));
  }, [source, destination, date]);

  if (loading) return <div className="loading"><div className="spinner"/> Searching buses...</div>;

  return (
    <div className="page">
      <h1 className="page-title">🚌 Available Buses</h1>
      <p className="page-subtitle">{source} → {destination} | {new Date(date).toLocaleDateString('en-IN', { dateStyle:'long' })}</p>

      {error && <div className="alert alert-error">{error}</div>}

      {buses.length === 0 ? (
        <div className="card" style={{ textAlign:'center', padding: 60 }}>
          <div style={{ fontSize:'4rem', marginBottom:16 }}>😔</div>
          <h3>No buses found</h3>
          <p style={{ color:'var(--text-muted)', marginTop:8 }}>Try a different date or route</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {buses.map((s) => {
            const fare = (s.route?.base_fare * s.fare_multiplier).toFixed(0);
            return (
              <div className="card" key={s.schedule_id} id={`bus-card-${s.schedule_id}`} style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:24, alignItems:'center' }}>
                <div>
                  <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:8 }}>
                    <h3 style={{ fontFamily:'Outfit', fontSize:'1.2rem' }}>{s.bus?.bus_name}</h3>
                    <span className="badge badge-purple">{s.bus?.bus_type}</span>
                    <span className="badge badge-green">{s.available_seats} seats left</span>
                  </div>
                  <div style={{ color:'var(--text-muted)', fontSize:'0.875rem', display:'flex', gap:24, flexWrap:'wrap' }}>
                    <span>🚌 {s.bus?.bus_number}</span>
                    <span>🕐 {s.departure_time} → {s.arrival_time}</span>
                    <span>📅 {s.travel_date}</span>
                    {s.bus?.amenities && <span>✨ {s.bus.amenities.split(',').slice(0,3).join(' · ')}</span>}
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily:'Outfit', fontSize:'1.8rem', fontWeight:800, color:'var(--success)' }}>₹{fare}</div>
                  <div style={{ color:'var(--text-muted)', fontSize:'0.8rem', marginBottom:12 }}>per person</div>
                  <button
                    className="btn btn-primary"
                    id={`btn-select-${s.schedule_id}`}
                    onClick={() => navigate(`/seats/${s.schedule_id}`, { state: { schedule: s, fare: +fare } })}
                  >
                    Select Seats →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
