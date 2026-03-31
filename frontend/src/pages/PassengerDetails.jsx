import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PassengerDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { schedule, selected, totalFare } = state || {};
  const count = selected?.length || 1;

  const [passengers, setPassengers] = useState(
    Array.from({ length: count }, () => ({ name:'', age:'', gender:'', id_type:'', id_number:'' }))
  );

  const change = (i, field, val) => {
    const p = [...passengers]; p[i] = { ...p[i], [field]: val };
    setPassengers(p);
  };

  const proceed = (e) => {
    e.preventDefault();
    navigate('/payment', {
      state: { schedule, selected, totalFare, passengers },
    });
  };

  if (!schedule) return <div className="page"><div className="alert alert-error">No booking context. <a href="/search">Start over</a></div></div>;

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <h1 className="page-title">👤 Passenger Details</h1>
      <p className="page-subtitle">Enter details for all {count} passenger{count > 1 ? 's' : ''}</p>

      {/* Booking Summary */}
      <div className="card" style={{ marginBottom:24, background:'rgba(108,99,255,0.1)', border:'1px solid rgba(108,99,255,0.3)' }}>
        <div style={{ display:'flex', gap:24, flexWrap:'wrap', fontSize:'0.9rem' }}>
          <span>🚌 {schedule.bus?.bus_name}</span>
          <span>📅 {schedule.travel_date}</span>
          <span>🕐 {schedule.departure_time}</span>
          <span>💺 {selected?.map(s=>s.seat_number).join(', ')}</span>
          <span style={{ marginLeft:'auto', color:'var(--success)', fontWeight:700 }}>₹{totalFare}</span>
        </div>
      </div>

      <form onSubmit={proceed}>
        {passengers.map((p, i) => (
          <div className="card" key={i} style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom:16, color:'var(--primary-light)' }}>Passenger {i+1} — Seat {selected?.[i]?.seat_number}</h3>
            <div className="grid-2">
              <div className="form-group">
                <label>Full Name</label>
                <input id={`p${i}-name`} placeholder="Passenger name" value={p.name} onChange={e=>change(i,'name',e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input id={`p${i}-age`} type="number" min="1" max="120" placeholder="Age" value={p.age} onChange={e=>change(i,'age',e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select id={`p${i}-gender`} value={p.gender} onChange={e=>change(i,'gender',e.target.value)}>
                  <option value="">Select</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>ID Type</label>
                <select id={`p${i}-idtype`} value={p.id_type} onChange={e=>change(i,'id_type',e.target.value)}>
                  <option value="">Select</option>
                  <option>Aadhaar</option><option>PAN</option><option>Passport</option><option>Voter ID</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn:'span 2' }}>
                <label>ID Number</label>
                <input id={`p${i}-idno`} placeholder="ID proof number" value={p.id_number} onChange={e=>change(i,'id_number',e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        <button type="submit" className="btn btn-primary btn-lg btn-full" id="btn-proceed-payment">
          Proceed to Payment →
        </button>
      </form>
    </div>
  );
}
