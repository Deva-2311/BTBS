import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ManageSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses]         = useState([]);
  const [routes, setRoutes]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm] = useState({ bus_id:'', route_id:'', departure_time:'', arrival_time:'', travel_date:'', available_seats:'', fare_multiplier:'1.0' });

  const load = () =>
    Promise.all([
      api.get('/schedules'),
      api.get('/buses'),
      api.get('/routes'),
    ]).then(([s, b, r]) => { setSchedules(s.data); setBuses(b.data); setRoutes(r.data); })
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    await api.post('/schedules', form);
    setShowForm(false);
    setForm({ bus_id:'', route_id:'', departure_time:'', arrival_time:'', travel_date:'', available_seats:'', fare_multiplier:'1.0' });
    load();
  };

  if (loading) return <div className="loading"><div className="spinner"/> Loading schedules...</div>;

  return (
    <div className="page">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <div>
          <h1 className="page-title">📅 Manage Schedules</h1>
          <p className="page-subtitle">Assign buses to routes on specific dates</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} id="btn-add-schedule">
          {showForm ? '✕ Close' : '+ Add Schedule'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom:24 }}>
          <h3 style={{ marginBottom:16 }}>Add New Schedule</h3>
          <form onSubmit={save}>
            <div className="grid-2">
              <div className="form-group">
                <label>Bus</label>
                <select id="inp-bus" name="bus_id" value={form.bus_id} onChange={change} required>
                  <option value="">Select Bus</option>
                  {buses.map(b => <option key={b.bus_id} value={b.bus_id}>{b.bus_name} ({b.bus_number})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Route</label>
                <select id="inp-route" name="route_id" value={form.route_id} onChange={change} required>
                  <option value="">Select Route</option>
                  {routes.map(r => <option key={r.route_id} value={r.route_id}>{r.source_city} → {r.destination_city}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Travel Date</label>
                <input id="inp-travel-date" type="date" name="travel_date" value={form.travel_date} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Departure Time</label>
                <input id="inp-dep-time" type="time" name="departure_time" value={form.departure_time} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Arrival Time</label>
                <input id="inp-arr-time" type="time" name="arrival_time" value={form.arrival_time} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Available Seats</label>
                <input id="inp-seats" type="number" name="available_seats" placeholder="40" value={form.available_seats} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Fare Multiplier</label>
                <input id="inp-fare-mult" type="number" step="0.1" name="fare_multiplier" placeholder="1.0" value={form.fare_multiplier} onChange={change} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn-save-schedule">Add Schedule</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Bus</th><th>Route</th><th>Date</th><th>Departure</th><th>Arrival</th><th>Seats</th><th>Fare ×</th><th>Status</th></tr>
            </thead>
            <tbody>
              {schedules.map((s) => (
                <tr key={s.schedule_id} id={`row-sch-${s.schedule_id}`}>
                  <td>{s.schedule_id}</td>
                  <td>{s.bus?.bus_name}</td>
                  <td style={{ fontSize:'0.85rem' }}>{s.route?.source_city} → {s.route?.destination_city}</td>
                  <td>{s.travel_date}</td>
                  <td>{s.departure_time}</td>
                  <td>{s.arrival_time}</td>
                  <td><span className="badge badge-green">{s.available_seats}</span></td>
                  <td>{s.fare_multiplier}×</td>
                  <td><span className={`badge ${s.status==='Active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
