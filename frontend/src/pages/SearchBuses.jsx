import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function SearchBuses() {
  const navigate = useNavigate();
  const tomorrow  = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  const [form, setForm] = useState({ source:'', destination:'', date: defaultDate });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    navigate(`/buses?source=${form.source}&destination=${form.destination}&date=${form.date}`);
  };

  const popularRoutes = [
    ['Chennai', 'Coimbatore'], ['Chennai', 'Madurai'],
    ['Coimbatore', 'Bangalore'], ['Chennai', 'Salem'],
  ];

  return (
    <div className="page" style={{ maxWidth: 700, paddingTop: 60 }}>
      <h1 className="page-title">🔍 Search Buses</h1>
      <p className="page-subtitle">Find the best buses for your journey</p>

      <div className="card">
        <form onSubmit={submit}>
          <div className="grid-3" style={{ gap: 14 }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>From (Source)</label>
              <input
                id="input-source"
                name="source"
                list="cities"
                placeholder="e.g. Chennai"
                value={form.source}
                onChange={change}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>To (Destination)</label>
              <input
                id="input-destination"
                name="destination"
                list="cities"
                placeholder="e.g. Coimbatore"
                value={form.destination}
                onChange={change}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Travel Date</label>
              <input
                id="input-date"
                type="date"
                name="date"
                value={form.date}
                onChange={change}
                min={defaultDate}
                required
              />
            </div>
          </div>
          <datalist id="cities">
            <option>Chennai</option><option>Coimbatore</option>
            <option>Madurai</option><option>Salem</option>
            <option>Trichy</option><option>Bangalore</option>
            <option>Erode</option><option>Vellore</option>
          </datalist>
          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 20 }} id="btn-search">
            🔍 Search Buses
          </button>
        </form>
      </div>

      <div style={{ marginTop: 32 }}>
        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: 16, letterSpacing: '0.05em' }}>
          Quick Routes
        </h3>
        <div className="grid-2">
          {popularRoutes.map(([from, to]) => (
            <button
              key={from + to}
              className="btn btn-outline"
              id={`quick-${from}-${to}`}
              onClick={() => setForm({ ...form, source: from, destination: to })}
              style={{ justifyContent: 'flex-start' }}
            >
              🚌 {from} → {to}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
