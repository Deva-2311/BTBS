import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ route_name:'', source_city:'', destination_city:'', distance_km:'', estimated_duration:'', base_fare:'' });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => api.get('/routes').then(({ data }) => setRoutes(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    if (editing) await api.put(`/routes/${editing}`, form);
    else         await api.post('/routes', form);
    setEditing(null); setShowForm(false);
    setForm({ route_name:'', source_city:'', destination_city:'', distance_km:'', estimated_duration:'', base_fare:'' });
    load();
  };
  const edit = (r) => { setForm(r); setEditing(r.route_id); setShowForm(true); };
  const del  = async (id) => { if (confirm('Delete this route?')) { await api.delete(`/routes/${id}`); load(); } };

  if (loading) return <div className="loading"><div className="spinner"/> Loading routes...</div>;

  return (
    <div className="page">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <div>
          <h1 className="page-title">🗺️ Manage Routes</h1>
          <p className="page-subtitle">Define bus routes and base fares</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)} id="btn-add-route">
          {showForm ? '✕ Close' : '+ Add Route'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom:24 }}>
          <h3 style={{ marginBottom:16 }}>{editing ? 'Edit Route' : 'Add New Route'}</h3>
          <form onSubmit={save}>
            <div className="grid-2">
              <div className="form-group">
                <label>Route Name</label>
                <input id="inp-route-name" name="route_name" placeholder="Chennai - Coimbatore" value={form.route_name} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Distance (km)</label>
                <input id="inp-distance" type="number" name="distance_km" placeholder="494" value={form.distance_km} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Source City</label>
                <input id="inp-source" name="source_city" placeholder="Chennai" value={form.source_city} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Destination City</label>
                <input id="inp-dest" name="destination_city" placeholder="Coimbatore" value={form.destination_city} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Estimated Duration</label>
                <input id="inp-duration" name="estimated_duration" placeholder="8 hours" value={form.estimated_duration} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Base Fare (₹)</label>
                <input id="inp-fare" type="number" name="base_fare" placeholder="600" value={form.base_fare} onChange={change} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn-save-route">{editing ? 'Update' : 'Add Route'}</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Route Name</th><th>Source</th><th>Destination</th><th>Distance</th><th>Duration</th><th>Base Fare</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.route_id} id={`row-route-${r.route_id}`}>
                  <td>{r.route_id}</td>
                  <td><strong>{r.route_name}</strong></td>
                  <td>{r.source_city}</td>
                  <td>{r.destination_city}</td>
                  <td>{r.distance_km} km</td>
                  <td>{r.estimated_duration}</td>
                  <td style={{ color:'var(--success)', fontWeight:600 }}>₹{r.base_fare}</td>
                  <td>
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn btn-outline btn-sm" onClick={()=>edit(r)} id={`btn-edit-route-${r.route_id}`}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={()=>del(r.route_id)} id={`btn-del-route-${r.route_id}`}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
