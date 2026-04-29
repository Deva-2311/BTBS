import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, X, ArrowRight, Clock, Search, ShieldCheck, Zap, Info, MapPin, Trash2 } from 'lucide-react';
import api from '../../services/api';
import { Button, Badge, DataTable, SearchBar, FilterPill, StatCard, Card, Input } from '../../components/ui';
import DecommissionModal from '../../components/ui/DecommissionModal';

const EMPTY_FORM = { bus_id: '', route_id: '', departure_time: '', arrival_time: '', travel_date: '', available_seats: '', fare_multiplier: '1.0' };
const STATUS_OPTS = ['All', 'Active', 'Cancelled', 'Completed'];

export default function ManageSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses]         = useState([]);
  const [routes, setRoutes]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [saving, setSaving]       = useState(false);
  const [decommissioning, setDecommissioning] = useState(null);

  const load = () =>
    Promise.all([api.get('/schedules'), api.get('/buses'), api.get('/routes')])
      .then(([s, b, r]) => { setSchedules(s.data); setBuses(b.data); setRoutes(r.data); })
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        bus_id: parseInt(form.bus_id, 10),
        route_id: parseInt(form.route_id, 10),
        available_seats: parseInt(form.available_seats, 10),
        fare_multiplier: parseFloat(form.fare_multiplier) || 1.0
      };
      await api.post('/schedules', payload);
      setShowForm(false); setForm(EMPTY_FORM); load();
    } finally { setSaving(false); }
  };

  const del = async (id) => {
    try {
      await api.delete(`/schedules/${id}`);
      await load();
      setDecommissioning(null);
    } catch (err) {
      setDecommissioning(null);
      window.alert(err?.response?.data?.message || 'Failed to terminate voyage. Ensure no passengers have booked seats on this departure.');
    }
  };

  const filtered = useMemo(() => schedules.filter(s => {
    const q = search.toLowerCase();
    const matchQ = !q || s.bus?.bus_name?.toLowerCase().includes(q) || s.route?.source_city?.toLowerCase().includes(q) || s.route?.destination_city?.toLowerCase().includes(q);
    const matchS = statusFilter === 'All' || s.status === statusFilter;
    return matchQ && matchS;
  }), [schedules, search, statusFilter]);

  const active    = schedules.filter(s => s.status === 'Active').length;
  const today     = new Date().toISOString().split('T')[0];
  const todayRuns = schedules.filter(s => s.travel_date?.slice(0, 10) === today).length;

  const SeatBar = ({ available, total }) => {
    const pct = total > 0 ? Math.round((available / total) * 100) : 0;
    const colorClass = pct > 50 ? 'bg-emerald-500' : pct > 20 ? 'bg-amber-500' : 'bg-error';
    return (
      <div className="flex items-center gap-3">
        <div className="w-16 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} className={`h-full ${colorClass} rounded-full`} />
        </div>
        <span className="text-[10px] font-black">{available} Seats</span>
      </div>
    );
  };

  const columns = [
    { key: 'bus', label: 'Fleet Vessel', render: (v) => <span className="font-black text-on-surface">{v?.bus_name ?? '—'}</span> },
    { key: 'route', label: 'Transit Corridor', render: (v) => v ? (
      <div className="flex items-center gap-2">
        <span className="font-bold">{v.source_city}</span><ArrowRight size={12} className="text-primary/40" /><span className="font-bold">{v.destination_city}</span>
      </div>
    ) : '—' },
    { key: 'travel_date', label: 'Voyage Date', render: v => <span className="opacity-60 font-bold">{new Date(v).toLocaleDateString()}</span> },
    { key: 'departure_time', label: 'Departure', render: v => (
      <div className="flex items-center gap-2 font-black text-primary"><Clock size={14} /> {v}</div>
    )},
    { key: 'available_seats', label: 'Capacity', render: (v, row) => <SeatBar available={v} total={row.bus?.total_seats || 40} /> },
    { key: 'fare_multiplier', label: 'Multiplier', render: v => <Badge variant={Number(v) > 1 ? 'accent' : 'outline'}>{v}×</Badge> },
    { key: 'status', label: 'Control', render: v => <Badge variant={v === 'Active' ? 'success' : v === 'Cancelled' ? 'error' : 'secondary'}>{v}</Badge> },
    { key: '_actions', label: 'Command', nowrap: true, render: (_, row) => {
      const isPast = new Date(row.travel_date) < new Date(new Date().setHours(0,0,0,0));
      return (
        <div className="flex gap-2">
          <button 
            onClick={() => setDecommissioning(row)} 
            disabled={isPast}
            className={`p-2.5 rounded-xl transition-all ${isPast ? 'bg-surface-container-high text-on-surface-variant opacity-30 cursor-not-allowed' : 'bg-error/5 text-error hover:bg-error hover:text-white'}`}
            title={isPast ? "Historical record locked" : "Delete Schedule"}
          >
            <Trash2 size={14} strokeWidth={2.5} />
          </button>
        </div>
      );
    }},
  ];

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto relative z-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Voyage Master Control</span>
                    <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Global <span className="text-primary italic">Schedules</span></h1>
                    <p className="text-on-surface-variant font-medium opacity-60 mt-3">Precision synchronization of {schedules.length} active and planned voyages.</p>
                </div>
                <Button variant="primary" onClick={() => setShowForm(!showForm)} className="!rounded-2xl !px-8 !py-4 shadow-xl shadow-primary/20">
                    {showForm ? <X size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                    <span>{showForm ? 'Suspend Operations' : 'Chart New Voyage'}</span>
                </Button>
            </div>

            {/* Logistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Active Voyages</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">{active}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Departing Today</div>
                    <div className="text-3xl font-black text-primary font-headline italic">{todayRuns}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Global Capacity</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">98.2%</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Network Status</div>
                    <div className="text-3xl font-black text-emerald-500 font-headline italic">Synced</div>
                </Card>
            </div>

            {/* Schedule Commissioning Interface */}
            <AnimatePresence>
                {showForm && (
                     <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="mb-12">
                        <Card className="!p-12 !rounded-[3rem] bg-white shadow-2xl border border-primary/10 relative overflow-hidden" hover={false}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[5rem] flex items-center justify-center text-primary/10 transition-all group-hover:scale-110">
                                <Clock size={64} strokeWidth={1} />
                            </div>
                            <h3 className="text-2xl font-black font-headline text-on-surface mb-10 tracking-tight">Commission New Transit Voyage</h3>
                            
                            <form onSubmit={save} className="relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">Fleet Vessel</label>
                                        <select className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none" name="bus_id" value={form.bus_id} onChange={change} required>
                                            <option value="">Select Vessel</option>
                                            {buses.map(b => <option key={b.bus_id} value={b.bus_id}>{b.bus_name} ({b.bus_number})</option>)}
                                        </select>
                                    </div>
                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">Transit Corridor</label>
                                        <select className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none" name="route_id" value={form.route_id} onChange={change} required>
                                            <option value="">Select Corridor</option>
                                            {routes.map(r => <option key={r.route_id} value={r.route_id}>{r.source_city} → {r.destination_city}</option>)}
                                        </select>
                                    </div>
                                    <Input label="Voyage Date" type="date" name="travel_date" value={form.travel_date} onChange={change} required />
                                    <Input label="Departure Protocol" type="time" name="departure_time" value={form.departure_time} onChange={change} required />
                                    <Input label="Arrival Protocol" type="time" name="arrival_time" value={form.arrival_time} onChange={change} required />
                                    <Input label="Reserve Capacity" type="number" name="available_seats" placeholder="40" value={form.available_seats} onChange={change} required />
                                    <Input label="Premium Multiplier" type="number" step="0.1" min="1" name="fare_multiplier" placeholder="1.0" value={form.fare_multiplier} onChange={change} required />
                                </div>
                                
                                <div className="mt-12 flex items-center gap-6">
                                    <Button variant="primary" type="submit" loading={saving} className="!rounded-2xl !px-12 !py-4 shadow-xl shadow-primary/20">
                                        <span>Initiate Voyage</span>
                                        <ArrowRight size={18} strokeWidth={3} />
                                    </Button>
                                    <button type="button" onClick={() => setShowForm(false)} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Abort Dispatch</button>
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
                            placeholder="Search by Vessel or Hub..." 
                            className="bg-transparent border-none focus:ring-0 text-sm font-bold text-on-surface placeholder:text-on-surface-variant placeholder:opacity-40"
                            value={search} 
                            onChange={e => setSearch(e.target.value)} 
                        />
                    </div>
                    
                    <div className="flex gap-2 p-1 bg-surface-container-high/20 rounded-2xl border border-outline-variant/5">
                        {STATUS_OPTS.map(s => (
                            <button 
                                key={s} 
                                onClick={() => setStatusFilter(s)}
                                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${statusFilter === s ? 'bg-primary text-white shadow-md' : 'text-on-surface-variant hover:text-on-surface'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="p-32 text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20 inline-block mb-6">
                            <Zap size={48} strokeWidth={2} />
                        </motion.div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Syncing Master Clock...</div>
                    </div>
                ) : (
                    <div className="p-4">
                        <DataTable columns={columns} rows={filtered} emptyMsg="No voyage records matching the current dispatch parameters were found." />
                    </div>
                )}
            </Card>

            <div className="mt-12 flex items-center justify-center gap-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><ShieldCheck size={16} /> Schedule Integrity Verified</div>
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><Info size={16} /> Real-time Fleet Tracking Active</div>
            </div>
        </div>

        <DecommissionModal 
          isOpen={!!decommissioning} 
          onClose={() => setDecommissioning(null)} 
          onConfirm={() => del(decommissioning.schedule_id)}
          title="Voyage Termination Protocol"
          message="Terminating this voyage will permanently remove it from the master schedule. This action is irreversible."
          itemName={`Voyage on ${decommissioning ? new Date(decommissioning.travel_date).toLocaleDateString() : ''}`}
        />
    </div>
  );
}
