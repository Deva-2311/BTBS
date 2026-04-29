import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Plus, X, Pencil, Trash2, Wifi, BatteryCharging, Search, Filter, ShieldCheck, Zap, Info, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import { Button, Badge, DataTable, SearchBar, FilterPill, Input, StatCard, Card } from '../../components/ui';
import DecommissionModal from '../../components/ui/DecommissionModal';

const EMPTY_FORM = { bus_number: '', bus_name: '', bus_type: 'Sleeper', total_seats: '', amenities: '', is_active: true };
const BUS_TYPES = ['All', 'AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper'];

export default function ManageBuses() {
  const [buses, setBuses]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [editing, setEditing]   = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch]     = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [saving, setSaving]     = useState(false);
  const [decommissioning, setDecommissioning] = useState(null);

  const load = () => api.get('/buses').then(({ data }) => setBuses(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { 
        ...form, 
        total_seats: parseInt(form.total_seats, 10) || 0,
        is_active: form.is_active === true || form.is_active === 'true'
      };
      if (editing) await api.put(`/buses/${editing}`, payload);
      else         await api.post('/buses', payload);
      setForm(EMPTY_FORM); setEditing(null); setShowForm(false); await load();
    } finally { setSaving(false); }
  };

  const edit = (b) => { setForm(b); setEditing(b.bus_id); setShowForm(true); };
  const del  = async (id) => { 
    try {
      await api.delete(`/buses/${id}`); 
      await load();
      setDecommissioning(null);
    } catch (err) {
      setDecommissioning(null);
      window.alert(err?.response?.data?.message || 'Failed to decommission vessel. Ensure it has no active schedules or voyages assigned.');
    }
  };

  const filtered = useMemo(() => buses.filter(b => {
    const q = search.toLowerCase();
    const matchQ = !q || b.bus_name?.toLowerCase().includes(q) || b.bus_number?.toLowerCase().includes(q);
    const matchT = typeFilter === 'All' || b.bus_type === typeFilter;
    return matchQ && matchT;
  }), [buses, search, typeFilter]);

  const columns = [
    { key: 'bus_number', label: 'Vessel ID', render: v => <span className="font-black text-primary tracking-widest">{v}</span> },
    { key: 'bus_name',   label: 'Model / Name', render: v => <span className="font-bold text-on-surface">{v}</span> },
    { key: 'bus_type',   label: 'Classification', render: v => <Badge variant="outline">{v}</Badge> },
    { key: 'total_seats', label: 'Capacity', render: v => <span className="font-bold">{v} Seats</span> },
    { key: 'is_active',  label: 'Status', render: v => <Badge variant={v ? 'success' : 'error'}>{v ? 'Operational' : 'Maintenance'}</Badge> },
    { key: '_actions', label: 'Operations', nowrap: true, render: (_, row) => (
      <div className="flex gap-2">
        <button onClick={() => edit(row)} className="p-2.5 bg-primary/5 text-primary rounded-xl hover:bg-primary hover:text-white transition-all">
          <Pencil size={14} strokeWidth={2.5} />
        </button>
        <button onClick={() => setDecommissioning(row)} className="p-2.5 bg-error/5 text-error rounded-xl hover:bg-error hover:text-white transition-all">
          <Trash2 size={14} strokeWidth={2.5} />
        </button>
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
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Fleet Logistics</span>
                    <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Vehicle <span className="text-primary italic">Inventory</span></h1>
                    <p className="text-on-surface-variant font-medium opacity-60 mt-3">Monitoring {buses.length} active vessels across the Voyager network.</p>
                </div>
                <Button variant="primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY_FORM); }} className="!rounded-2xl !px-8 !py-4 shadow-xl shadow-primary/20">
                    {showForm ? <X size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                    <span>{showForm ? 'Cancel Operation' : 'Commission Vessel'}</span>
                </Button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Total Vessels</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">{buses.length}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Operational</div>
                    <div className="text-3xl font-black text-emerald-500 font-headline italic">{buses.filter(b => b.is_active).length}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Premium Tier</div>
                    <div className="text-3xl font-black text-primary font-headline italic">{buses.filter(b => b.bus_type === 'Sleeper').length}</div>
                </Card>
                <Card className="!p-8 !rounded-[2.2rem] bg-surface-container-lowest/60 border border-outline-variant/10 shadow-sm" hover={false}>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant mb-1 opacity-50">Fleet Capacity</div>
                    <div className="text-3xl font-black text-on-surface font-headline italic">{buses.reduce((acc, b) => acc + (parseInt(b.total_seats) || 0), 0)}</div>
                </Card>
            </div>

            {/* Form Overlay */}
            <AnimatePresence>
                {showForm && (
                    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="mb-12">
                        <Card className="!p-12 !rounded-[3rem] bg-white shadow-2xl border border-primary/10 relative overflow-hidden" hover={false}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[5rem] flex items-center justify-center text-primary/10 transition-all group-hover:scale-110">
                                <Bus size={64} strokeWidth={1} />
                            </div>
                            <h3 className="text-2xl font-black font-headline text-on-surface mb-10 tracking-tight">{editing ? 'Modify Vessel Record' : 'New Vessel Registration'}</h3>
                            
                            <form onSubmit={save} className="relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <Input label="Vessel Registration (ID)" name="bus_number" placeholder="TN01AB1234" value={form.bus_number} onChange={change} required />
                                    <Input label="Fleet Display Name"   name="bus_name"   placeholder="Tamil Nadu Express" value={form.bus_name} onChange={change} required />
                                    
                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">Classification</label>
                                        <select 
                                            className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none"
                                            name="bus_type" 
                                            value={form.bus_type} 
                                            onChange={change}
                                        >
                                            {BUS_TYPES.slice(1).map(t => <option key={t}>{t}</option>)}
                                        </select>
                                    </div>

                                    <Input label="Total Seat Capacity" name="total_seats" type="number" placeholder="40" value={form.total_seats} onChange={change} required />
                                    
                                    <div className="lg:col-span-2">
                                        <Input label="On-board Amenities (Comma Separated)" name="amenities" placeholder="WiFi, Personal Climate Control, Charging Ports" value={form.amenities} onChange={change} />
                                    </div>

                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">Fleet Operational Status</label>
                                        <select 
                                            className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none"
                                            name="is_active" 
                                            value={form.is_active} 
                                            onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })}
                                        >
                                            <option value="true">Operational</option>
                                            <option value="false">Not in operation</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div className="mt-12 flex items-center gap-6">
                                    <Button variant="primary" type="submit" loading={saving} className="!rounded-2xl !px-12 !py-4 shadow-xl shadow-primary/20">
                                        <span>{editing ? 'Update Registry' : 'Complete Registration'}</span>
                                        <ArrowRight size={18} strokeWidth={3} />
                                    </Button>
                                    <button type="button" onClick={() => setShowForm(false)} className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Discard Draft</button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Inventory Table Container */}
            <Card className="!p-0 !rounded-[3rem] bg-surface-container-lowest/80 backdrop-blur-sm border border-outline-variant/10 shadow-sm overflow-hidden" hover={false}>
                {/* Custom Toolbar */}
                <div className="p-8 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4 bg-surface-container-high/40 px-6 py-2 rounded-full border border-outline-variant/10 w-full md:w-auto">
                        <Search size={16} className="text-on-surface-variant opacity-40" />
                        <input 
                            placeholder="Filter by ID or Name..." 
                            className="bg-transparent border-none focus:ring-0 text-sm font-bold text-on-surface placeholder:text-on-surface-variant placeholder:opacity-40"
                            value={search} 
                            onChange={e => setSearch(e.target.value)} 
                        />
                    </div>
                    
                    <div className="flex gap-2 p-1 bg-surface-container-high/20 rounded-2xl border border-outline-variant/5">
                        {BUS_TYPES.map(t => (
                            <button 
                                key={t} 
                                onClick={() => setTypeFilter(t)}
                                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${typeFilter === t ? 'bg-primary text-white shadow-md' : 'text-on-surface-variant hover:text-on-surface'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="p-32 text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20 inline-block mb-6">
                            <Zap size={48} strokeWidth={2} />
                        </motion.div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Syncing Fleet Data...</div>
                    </div>
                ) : (
                    <div className="p-4">
                        <DataTable columns={columns} rows={filtered} emptyMsg="No vessels matching the search criteria were found." />
                    </div>
                )}
            </Card>
            
            <div className="mt-12 flex items-center justify-center gap-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><ShieldCheck size={16} /> Asset Integrity Verified</div>
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><Info size={16} /> Real-time Telemetry Active</div>
            </div>
        </div>

        <DecommissionModal 
          isOpen={!!decommissioning} 
          onClose={() => setDecommissioning(null)} 
          onConfirm={() => del(decommissioning.bus_id)}
          title="Decommissioning Protocol 42-A"
          message="Initiating permanent removal of this vessel from active operations. This action cannot be undone."
          itemName={`${decommissioning?.bus_name} (${decommissioning?.bus_number})`}
        />
    </div>
  );
}
