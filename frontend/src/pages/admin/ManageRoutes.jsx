import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Plus, X, Pencil, Trash2, ArrowRight, Navigation, Search, ShieldCheck, Zap, Info } from 'lucide-react';
import api from '../../services/api';
import { Button, Badge, DataTable, SearchBar, Input, Card } from '../../components/ui';
import DecommissionModal from '../../components/ui/DecommissionModal';

const EMPTY_FORM = { route_name: '', source_city: '', destination_city: '', distance_km: '', estimated_duration: '', base_fare: '' };

export default function ManageRoutes() {
  const [routes, setRoutes]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [search, setSearch]     = useState('');
  const [saving, setSaving]     = useState(false);
  const [decommissioning, setDecommissioning] = useState(null);
  
  const formatDuration = (d) => {
    if (!d) return '—';
    if (typeof d === 'string') return d;
    if (typeof d === 'object') {
        const parts = [];
        if (d.hours) parts.push(`${d.hours}h`);
        if (d.minutes) parts.push(`${d.minutes}m`);
        return parts.join(' ') || '0m';
    }
    return String(d);
  };

  const load = () => api.get('/routes').then(({ data }) => setRoutes(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        distance_km: parseFloat(form.distance_km) || 0,
        base_fare: parseFloat(form.base_fare) || 0
      };
      if (editing) await api.put(`/routes/${editing}`, payload);
      else         await api.post('/routes', payload);
      setEditing(null); setShowForm(false); setForm(EMPTY_FORM); load();
    } finally { setSaving(false); }
  };

  const edit = (r) => { 
    setForm({
        ...r,
        estimated_duration: formatDuration(r.estimated_duration)
    }); 
    setEditing(r.route_id); 
    setShowForm(true); 
  };
  const del  = async (id) => { 
    try {
      await api.delete(`/routes/${id}`); 
      await load(); 
      setDecommissioning(null);
    } catch (err) {
      setDecommissioning(null);
      window.alert(err?.response?.data?.message || 'Failed to remove corridor. Ensure no active schedules are using this route.');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return !q ? routes : routes.filter(r =>
      r.source_city?.toLowerCase().includes(q) ||
      r.destination_city?.toLowerCase().includes(q) ||
      r.route_name?.toLowerCase().includes(q)
    );
  }, [routes, search]);

  const cities = useMemo(() => new Set([...routes.map(r => r.source_city), ...routes.map(r => r.destination_city)]), [routes]);
  const avgFare = useMemo(() => routes.length ? Math.round(routes.reduce((a, r) => a + Number(r.base_fare || 0), 0) / routes.length) : 0, [routes]);

  const columns = [
    { key: 'route_name', label: 'Corridor Name', render: v => <span className="font-black text-on-surface">{v}</span> },
    { key: 'source_city', label: 'Transit Path', render: (v, row) => (
      <div className="flex items-center gap-3">
        <span className="font-bold">{v}</span>
        <ArrowRight size={14} className="text-primary/40" />
        <span className="font-bold">{row.destination_city}</span>
      </div>
    )},
    { key: 'distance_km', label: 'Logistics', render: (v, row) => <span className="opacity-60">{v} km • {formatDuration(row.estimated_duration)}</span> },
    { key: 'base_fare', label: 'Base Premium', render: v => <span className="font-black text-primary italic">₹{Number(v).toLocaleString('en-IN')}</span> },
    { key: 'is_active', label: 'Status', render: v => <Badge variant={v !== false ? 'success' : 'error'}>{v !== false ? 'Operational' : 'Restricted'}</Badge> },
    { key: '_actions', label: 'Command', nowrap: true, render: (_, row) => (
      <div className="flex gap-2">
        <button onClick={() => edit(row)} className="p-2.5 bg-primary/5 text-primary rounded-xl hover:bg-primary hover:text-white transition-all"><Pencil size={14} strokeWidth={2.5} /></button>
        <button onClick={() => setDecommissioning(row)} className="p-2.5 bg-error/5 text-error rounded-xl hover:bg-error hover:text-white transition-all"><Trash2 size={14} strokeWidth={2.5} /></button>
      </div>
    )},
  ];

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto relative z-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Network Topology</span>
                    <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Route <span className="text-primary italic">Corridors</span></h1>
                    <p className="text-on-surface-variant font-medium opacity-60 mt-3">Mapping {routes.length} primary corridors across {cities.size} metropolitan hubs.</p>
                </div>
                <Button variant="primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY_FORM); }} className="!rounded-2xl !px-8 !py-4 shadow-xl shadow-primary/20">
                    {showForm ? <X size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                    <span>{showForm ? 'Suspend Operations' : 'Chart New Corridor'}</span>
                </Button>
            </div>

            {/* Network Intelligence Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Total Corridors</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">{routes.length}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Hubs Connected</div>
                    <div className="text-3xl font-black text-primary font-headline italic">{cities.size}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Avg. Base Premium</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">₹{avgFare}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Network Status</div>
                    <div className="text-3xl font-black text-emerald-500 font-headline italic">Optimal</div>
                </Card>
            </div>

            {/* Route Definition Interface */}
            <AnimatePresence>
                {showForm && (
                     <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="mb-12">
                        <Card className="!p-12 !rounded-[3rem] bg-white shadow-2xl border border-primary/10 relative overflow-hidden" hover={false}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[5rem] flex items-center justify-center text-primary/10 transition-all group-hover:scale-110">
                                <Navigation size={64} strokeWidth={1} />
                            </div>
                            <h3 className="text-2xl font-black font-headline text-on-surface mb-10 tracking-tight">{editing ? 'Modify Corridor Parameters' : 'Define New Transit Corridor'}</h3>
                            
                            <form onSubmit={save} className="relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="md:col-span-2 lg:col-span-3">
                                        <Input label="Corridor Display Name" name="route_name" placeholder="Chennai - Coimbatore Elite Express" value={form.route_name} onChange={change} required />
                                    </div>
                                    <Input label="Origin Hub" name="source_city" placeholder="Chennai" value={form.source_city} onChange={change} required />
                                    <Input label="Destination Hub" name="destination_city" placeholder="Coimbatore" value={form.destination_city} onChange={change} required />
                                    <Input label="Distance (Logistics KM)" name="distance_km" type="number" placeholder="494" value={form.distance_km} onChange={change} required />
                                    <Input label="Estimated Transit Duration" name="estimated_duration" placeholder="8 hours" value={form.estimated_duration} onChange={change} required />
                                    <Input label="Base Premium Fare (₹)" name="base_fare" type="number" placeholder="1200" value={form.base_fare} onChange={change} required />
                                </div>
                                
                                <div className="mt-12 flex items-center gap-6">
                                    <Button variant="primary" type="submit" loading={saving} className="!rounded-2xl !px-12 !py-4 shadow-xl shadow-primary/20">
                                        <span>{editing ? 'Update Registry' : 'Initialize Corridor'}</span>
                                        <ArrowRight size={18} strokeWidth={3} />
                                    </Button>
                                    <button type="button" onClick={() => setShowForm(false)} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Abort Mapping</button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Registry Table Interface */}
            <Card className="!p-0 !rounded-[3rem] bg-surface-container-lowest/80 backdrop-blur-sm border border-outline-variant/10 shadow-sm overflow-hidden" hover={false}>
                <div className="p-8 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4 bg-surface-container-high/40 px-6 py-2 rounded-full border border-outline-variant/10 w-full md:w-auto">
                        <Search size={16} className="text-on-surface-variant opacity-40" />
                        <input 
                            placeholder="Filter by Hub or Corridor..." 
                            className="bg-transparent border-none focus:ring-0 text-sm font-bold text-on-surface placeholder:text-on-surface-variant placeholder:opacity-40"
                            value={search} 
                            onChange={e => setSearch(e.target.value)} 
                        />
                    </div>
                    <span className="text-[9px] font-black text-on-surface-variant opacity-40 uppercase tracking-widest">Displaying {filtered.length} Corridor Records</span>
                </div>

                {loading ? (
                    <div className="p-32 text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20 inline-block mb-6">
                            <Zap size={48} strokeWidth={2} />
                        </motion.div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Syncing Network Topology...</div>
                    </div>
                ) : (
                    <div className="p-4">
                        <DataTable columns={columns} rows={filtered} emptyMsg="No corridors matching the current telemetry parameters were found." />
                    </div>
                )}
            </Card>

            <div className="mt-12 flex items-center justify-center gap-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><ShieldCheck size={16} /> Cryptographic Route Validation Pass</div>
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><Info size={16} /> Global Transit Sync Active</div>
            </div>
        </div>

        <DecommissionModal 
          isOpen={!!decommissioning} 
          onClose={() => setDecommissioning(null)} 
          onConfirm={() => del(decommissioning.route_id)}
          title="Corridor Decommissioning Protocol"
          message="Proceeding with the permanent removal of this transit corridor. Ensure all associated schedules are reassigned."
          itemName={decommissioning?.route_name}
        />
    </div>
  );
}
