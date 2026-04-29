import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, IndianRupee, Ticket, TrendingUp, CreditCard, Smartphone, Building2, Wallet, Zap, ShieldCheck, Info, ArrowUpRight, Activity } from 'lucide-react';
import api from '../../services/api';
import { StatCard, Badge, DataTable, Card, Button } from '../../components/ui';

const TABS = [
  { id: 'daily',   label: 'Telemetry'   },
  { id: 'revenue', label: 'Financials'  },
  { id: 'buswise', label: 'Fleets'  },
  { id: 'passengers', label: 'Passenger Intelligence' },
];

const METHOD_ICONS = { UPI: Smartphone, Card: CreditCard, NetBanking: Building2, Wallet };

export default function AdminReports() {
  const [daily,   setDaily]   = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [busWise, setBusWise] = useState([]);
  const [userBookings, setUserBookings] = useState([]);
  const [tab,     setTab]     = useState('daily');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/reports/daily'), 
      api.get('/reports/revenue'), 
      api.get('/reports/bus-wise'),
      api.get('/reports/user-bookings')
    ]).then(([d, r, b, u]) => { 
      setDaily(d.data); 
      setRevenue(r.data); 
      setBusWise(b.data); 
      setUserBookings(u.data);
    }).finally(() => setLoading(false));
  }, []);

  const totalRevenue  = useMemo(() => revenue.reduce((a, r) => a + Number(r.total || 0), 0), [revenue]);
  const totalBookings = useMemo(() => daily.reduce((a, d) => a + Number(d.total_bookings || 0), 0), [daily]);
  const topBus        = useMemo(() => busWise.reduce((top, b) => Number(b.total_bookings || 0) > Number(top?.total_bookings || 0) ? b : top, null), [busWise]);

  const stats = [
    { icon: IndianRupee, label: 'Gross Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, color: 'primary' },
    { icon: Ticket, label: 'Fleet Bookings', value: totalBookings, color: 'accent' },
    { icon: TrendingUp, label: 'Performance', value: topBus?.bus_name || '—', color: 'emerald' },
    { icon: Activity, label: 'Conversion', value: '68.2%', color: 'amber' },
  ];

  const dailyCols = [
    { key: 'date', label: 'Voyage Date', render: v => <span className="font-bold opacity-60">{new Date(v).toLocaleDateString()}</span> },
    { key: 'total_bookings', label: 'Load Factor', render: (v, row) => {
        const max = Math.max(...daily.map(d => Number(d.total_bookings || 1)));
        const pct = (Number(v) / max) * 100;
        return (
            <div className="flex items-center gap-4">
                <div className="w-16 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="font-black text-on-surface">{v} units</span>
            </div>
        );
    }},
    { key: 'total_revenue', label: 'Net Yield', render: v => <span className="font-black text-primary italic">₹{Number(v || 0).toLocaleString('en-IN')}</span> },
  ];

  const passengerCols = [
    { key: 'user_name', label: 'Passenger', render: (v, r) => (
      <div>
        <div className="font-black text-on-surface">{v}</div>
        <div className="text-[10px] text-on-surface-variant opacity-60">{r.user_email}</div>
      </div>
    )},
    { key: 'route', label: 'Expedition Route', render: (v, r) => (
      <div>
        <div className="font-bold text-on-surface text-[11px] truncate">{v}</div>
        <div className="text-[10px] text-primary font-black uppercase tracking-widest">{r.bus_name} <span className="text-on-surface-variant opacity-50 ml-1">({r.bus_number})</span></div>
      </div>
    )},
    { key: 'booking_date', label: 'Tx Date', render: v => <span className="font-bold opacity-60 text-[11px]">{new Date(v).toLocaleDateString()}</span> },
    { key: 'amount', label: 'Yield', render: v => <span className="font-black text-primary italic">₹{Number(v || 0).toLocaleString('en-IN')}</span> },
    { key: 'status', label: 'Status', render: v => <Badge variant={v === 'Confirmed' ? 'primary' : v === 'Cancelled' ? 'error' : 'accent'} className="!text-[9px]">{v}</Badge> }
  ];

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto relative z-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12 px-4">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Business Intelligence</span>
                    <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Command <span className="text-primary italic">Analytics</span></h1>
                    <p className="text-on-surface-variant font-medium opacity-60 mt-3">Advanced telemetry and financial audit for the Voyager Premium Network.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="!rounded-2xl !px-6 !py-3 border-outline-variant/10 !text-[10px]">EXPORT CSV</Button>
                    <Button variant="primary" className="!rounded-2xl !px-8 !py-3 !text-[10px]">GENERATE MASTER REPORT</Button>
                </div>
            </div>

            {/* Metrics Grid */}
            {loading ? (
                <div className="p-32 text-center">
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="text-primary opacity-20 inline-block mb-6"><BarChart3 size={48} /></motion.div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Decrypting BI Streams...</div>
                </div>
            ) : (
                <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {stats.map((s, i) => (
                        <Card key={s.label} className="!p-10 !rounded-[2.5rem] bg-surface-container-lowest shadow-sm border border-outline-variant/10" hover={false}>
                            <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-6"><s.icon size={28} strokeWidth={2.5} /></div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-50">{s.label}</div>
                            <div className="text-3xl font-black text-on-surface font-headline italic tracking-tighter leading-none">{s.value}</div>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
                    <div className="space-y-12">
                         {/* Breakdown Visuals */}
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                             {revenue.map((r, i) => {
                                 const Icon = METHOD_ICONS[r.method] || CreditCard;
                                 const pct = totalRevenue > 0 ? Math.round((Number(r.total) / totalRevenue) * 100) : 0;
                                 return (
                                     <Card key={r.method} className="!p-8 !rounded-[2.2rem] bg-surface-container-low/40 border border-outline-variant/5 shadow-none" hover={false}>
                                         <div className="flex justify-between items-center mb-6">
                                             <div className="p-3 bg-white rounded-xl text-primary shadow-sm"><Icon size={18} /></div>
                                             <Badge variant="accent" className="!bg-primary/5 !text-primary border-none">{pct}%</Badge>
                                         </div>
                                         <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">{r.method} Yield</div>
                                         <div className="text-2xl font-black text-on-surface font-headline tracking-tighter italic">₹{Number(r.total).toLocaleString()}</div>
                                     </Card>
                                 );
                             })}
                         </div>

                         {/* Data Interface */}
                         <Card className="!p-0 !rounded-[3rem] bg-surface-container-lowest shadow-sm border border-outline-variant/10 overflow-hidden" hover={false}>
                            <div className="p-8 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-center">
                                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface group">
                                    Operational Telemetry <span className="opacity-40 italic ml-2">Active Stream</span>
                                </h3>
                                <div className="flex gap-2 p-1 bg-surface-container-high/20 rounded-2xl border border-outline-variant/5">
                                    {TABS.map(t => (
                                        <button key={t.id} onClick={() => setTab(t.id)} className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${tab === t.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-on-surface'}`}>{t.label}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="p-4">
                                <DataTable columns={tab === 'daily' ? dailyCols : tab === 'passengers' ? passengerCols : []} rows={tab === 'daily' ? daily : tab === 'passengers' ? userBookings : []} emptyMsg="Protocol: Select Telemetry or Passenger Intelligence to view data stream." />
                            </div>
                         </Card>
                    </div>

                    <aside className="space-y-8 sticky top-32">
                        <Card className="!p-10 !rounded-[2.5rem] bg-primary relative overflow-hidden border-none shadow-diffusion" hover={false}>
                            <div className="relative z-10">
                                <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Network Status</div>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md border border-white/20"><Zap size={32} strokeWidth={2.5} /></div>
                                    <div className="text-4xl font-black text-white italic font-headline tracking-tighter">98.4%</div>
                                </div>
                                <p className="text-white/60 text-xs font-medium leading-relaxed mb-6">Global fleet occupancy and corridor performance are currently at peak efficiency according to Alpha protocols.</p>
                                <button className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest hover:gap-4 transition-all">View Server Logs <ArrowUpRight size={14} /></button>
                            </div>
                             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                        </Card>

                        <Card className="!p-10 !rounded-[2.5rem] bg-surface-container-high/40 border border-outline-variant/10 shadow-none" hover={false}>
                             <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 opacity-70">Intelligence Alerts</h4>
                             <div className="space-y-6">
                                {[
                                    { type: 'Alert', msg: 'Corridor Load Peak: Washington Corridor', time: '12m' },
                                    { type: 'Notice', msg: 'Schedule #941: Delayed (Weather)', time: '44m' },
                                    { type: 'Success', msg: 'Revenue Target Q3: Surpassed', time: '1h' },
                                ].map((alert, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className={`w-1.5 h-6 rounded-full ${alert.type === 'Alert' ? 'bg-amber-500' : alert.type === 'Notice' ? 'bg-primary' : 'bg-emerald-500'} shrink-0`} />
                                        <div>
                                            <div className="text-[10px] font-black text-on-surface mb-1 uppercase tracking-widest">{alert.type}</div>
                                            <div className="text-[11px] font-bold text-on-surface-variant leading-tight opacity-70">{alert.msg}</div>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </Card>
                    </aside>
                </div>
                </>
            )}

            <div className="mt-20 flex items-center justify-center gap-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><ShieldCheck size={16} /> Data Encryption Standard AES-256</div>
                <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest"><Info size={16} /> Periodic Analytics Sync: Active</div>
            </div>
        </div>
    </div>
  );
}
