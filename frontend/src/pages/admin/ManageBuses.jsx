import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ManageBuses() {
  const [buses, setBuses]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm]     = useState({ bus_number:'', bus_name:'', bus_type:'AC', total_seats:'', amenities:'' });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get('/buses').then(({ data }) => setBuses(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    if (editing) { await api.put(`/buses/${editing}`, form); }
    else          { await api.post('/buses', form); }
    setForm({ bus_number:'', bus_name:'', bus_type:'AC', total_seats:'', amenities:'' });
    setEditing(null); setShowForm(false); load();
  };

  const edit = (b) => { setForm(b); setEditing(b.bus_id); setShowForm(true); };
  const del  = async (id) => { if (confirm('Delete this bus?')) { await api.delete(`/buses/${id}`); load(); } };

  if (loading) return <div className="loading"><div className="spinner"/> Loading buses...</div>;

  return (
    <div className="page">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <div>
          <h1 className="page-title">🚌 Manage Buses</h1>
          <p className="page-subtitle">Add, edit, or remove buses from the fleet</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ bus_number:'', bus_name:'', bus_type:'AC', total_seats:'', amenities:'' }); }} id="btn-add-bus">
          {showForm ? '✕ Close' : '+ Add Bus'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom:16 }}>{editing ? 'Edit Bus' : 'Add New Bus'}</h3>
          <form onSubmit={save}>
            <div className="grid-2">
              <div className="form-group">
                <label>Bus Number</label>
                <input id="inp-bus-number" name="bus_number" placeholder="TN01AB1234" value={form.bus_number} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Bus Name</label>
                <input id="inp-bus-name" name="bus_name" placeholder="Tamil Nadu Express" value={form.bus_name} onChange={change} required />
              </div>
              <div className="form-group">
                <label>Bus Type</label>
                <select id="inp-bus-type" name="bus_type" value={form.bus_type} onChange={change}>
                  <option>AC</option><option>Non-AC</option><option>Sleeper</option><option>Semi-Sleeper</option>
                </select>
              </div>
              <div className="form-group">
                <label>Total Seats</label>
                <input id="inp-total-seats" type="number" name="total_seats" placeholder="40" value={form.total_seats} onChange={change} required />
              </div>
              <div className="form-group" style={{ gridColumn:'span 2' }}>
                <label>Amenities</label>
                <input id="inp-amenities" name="amenities" placeholder="WiFi,Charging Port,Water Bottle" value={form.amenities} onChange={change} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" id="btn-save-bus">{editing ? 'Update Bus' : 'Add Bus'}</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th><th>Bus Number</th><th>Bus Name</th><th>Type</th><th>Seats</th><th>Amenities</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((b) => (
                <tr key={b.bus_id} id={`row-bus-${b.bus_id}`}>
                  <td>{b.bus_id}</td>
                  <td><strong>{b.bus_number}</strong></td>
                  <td>{b.bus_name}</td>
                  <td><span className="badge badge-purple">{b.bus_type}</span></td>
                  <td>{b.total_seats}</td>
                  <td style={{ fontSize:'0.8rem', maxWidth:160, overflow:'hidden', textOverflow:'ellipsis' }}>{b.amenities||'—'}</td>
                  <td><span className={`badge ${b.is_active ? 'badge-green' : 'badge-red'}`}>{b.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => edit(b)} id={`btn-edit-bus-${b.bus_id}`}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(b.bus_id)} id={`btn-del-bus-${b.bus_id}`}>🗑️</button>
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
