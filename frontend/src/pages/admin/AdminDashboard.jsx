import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Bus, Route, Calendar, BarChart3,
  Ticket, CheckCircle, XCircle, IndianRupee, Activity, Clock,
  Users, TrendingUp, ShieldCheck, Zap, ArrowRight, Settings, Info, Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { StatCard, Card, Badge, Logo } from '../../components/ui';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/summary')
      .then(({ data }) => setSummary(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { icon: IndianRupee,  label: 'Total Revenue', value: summary?.total_revenue ? `₹${Number(summary.total_revenue).toLocaleString('en-IN')}` : '₹0', color: 'primary' },
    { icon: Ticket,       label: 'Total Bookings',  value: summary?.total ?? '0', color: 'accent' },
    { icon: Users,        label: 'Active Guests',   value: summary?.confirmed ?? '0', color: 'emerald' },
    { icon: Activity,     label: 'System Load',     value: '94%', color: 'amber' },
  ];

  const adminNav = [
    { to: '/admin/buses',     Icon: Bus,       label: 'Fleet Management', desc: 'Secure control over Voyager motorcoaches and inventory.' },
    { to: '/admin/routes',    Icon: Route,     label: 'Route Network', desc: 'Define and optimize regional travel corridors.' },
    { to: '/admin/schedules', Icon: Calendar,  label: 'Schedule Control', desc: 'Master clock for all active and future voyages.' },
    { to: '/admin/bookings',  Icon: Activity,  label: 'Passenger Intelligence', desc: 'Insight into passenger flow and ticket manipulation.' },
    { to: '/admin/users',     Icon: Users,     label: 'Audience Intelligence', desc: 'Administrative control over registered personnel and accounts.' },
    { to: '/admin/reports',   Icon: BarChart3, label: 'Command Analytics', desc: 'Deep-tissue data mining for business intelligence.' },
  ];

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-[1600px] mx-auto relative z-10">
            {/* Top Command Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 px-4">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <Badge variant="accent" className="!bg-primary/5 !text-primary border-none !px-4 !py-1.5 flex items-center gap-2">
                            <ShieldCheck size={12} strokeWidth={3} />
                            <span>Security Level: Alpha Enabled</span>
                        </Badge>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Voyager <span className="text-primary italic">Control Center</span></h1>
                    <p className="text-on-surface-variant font-medium opacity-60 mt-3">Personnel: System Administrator — Restricted Access protocol active.</p>
                </div>
                <div className="flex items-center gap-4 bg-surface-container-high/40 p-3 rounded-[2rem] border border-outline-variant/10 shadow-sm backdrop-blur-md">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black border border-primary/20">A</div>
                    <div className="pr-4">
                        <div className="text-[10px] font-black uppercase tracking-widest text-on-surface leading-none mb-1">Session Active</div>
                        <div className="text-xs font-bold text-on-surface-variant opacity-60">{user?.full_name || 'Admin'}</div>
                    </div>
                </div>
            </div>

            {/* Main KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {stats.map((s, i) => (
                    <motion.div 
                        key={s.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="!p-10 !rounded-[2.5rem] bg-surface-container-lowest shadow-sm border border-outline-variant/10 group" hover={false}>
                            <div className="flex justify-between items-start mb-6">
                                <div className={`w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary transition-transform group-hover:scale-110`}>
                                    <s.icon size={28} strokeWidth={2.5} />
                                </div>
                                <div className="text-emerald-500 flex items-center gap-1 font-black text-[10px] uppercase tracking-widest leading-none">
                                    <TrendingUp size={12} strokeWidth={3} /> +12%
                                </div>
                            </div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-50">{s.label}</div>
                            <div className="text-4xl font-black text-on-surface font-headline italic tracking-tighter leading-none">{s.value}</div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
                <div className="space-y-10">
                    <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-on-surface-variant border-b border-outline-variant/10 pb-6 mb-8">System Operations Management</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {adminNav.map((nav, i) => (
                            <Link to={nav.to} key={nav.to}>
                                <motion.div 
                                    whileHover={{ y: -5 }}
                                    className="group bg-surface-container-low/40 rounded-[2.5rem] p-10 border border-outline-variant/5 shadow-sm hover:shadow-diffusion hover:bg-white transition-all duration-500"
                                >
                                    <div className="w-16 h-16 rounded-[1.8rem] bg-white flex items-center justify-center text-primary mb-10 shadow-sm border border-outline-variant/5 transition-transform group-hover:scale-110">
                                        <nav.Icon size={32} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-2xl font-black font-headline text-on-surface mb-3 tracking-tight">{nav.label}</h3>
                                    <p className="text-sm font-medium text-on-surface-variant opacity-60 leading-relaxed mb-8">{nav.desc}</p>
                                    <div className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                                        Initialize Controller <ArrowRight size={14} strokeWidth={3} />
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>

                <aside className="space-y-8 sticky top-32">
                    <Card className="!p-10 !rounded-[2.5rem] bg-surface-container-low/40 border-none shadow-none" hover={false}>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 opacity-70">Live Activity Log</h3>
                        <div className="space-y-8">
                            {[
                                { user: 'System', action: 'Route DB Optimised', time: '2m' },
                                { user: 'Admin-2', action: 'New Schedule #842 Created', time: '14m' },
                                { user: 'Gateway', action: 'Payment Verified (TX-9912)', time: '22m' },
                                { user: 'Janitor', action: 'Session Overflow Cleared', time: '1h' },
                            ].map((log, i) => (
                                <div key={i} className="flex gap-4 items-start relative pb-8 last:pb-0">
                                    {i < 3 && <div className="absolute left-1.5 top-5 bottom-0 w-px bg-outline-variant/20" />}
                                    <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0 z-10 p-0.5 border-2 border-white shadow-sm" />
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-center mb-0.5">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-on-surface">{log.user}</span>
                                            <span className="text-[9px] font-bold text-on-surface-variant opacity-40">{log.time}</span>
                                        </div>
                                        <div className="text-[11px] font-bold text-on-surface-variant leading-tight">{log.action}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="!bg-primary !p-10 !rounded-[2.5rem] shadow-diffusion relative overflow-hidden group border-none" hover={false}>
                        <div className="relative z-10 flex flex-col items-center text-center">
                             <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 backdrop-blur-md">
                                <Zap size={32} strokeWidth={2.5} />
                             </div>
                             <h4 className="text-2xl font-black text-white font-headline tracking-tighter mb-4 leading-tight">DBMS Report Ready</h4>
                             <p className="text-white/60 text-sm font-medium mb-10 leading-relaxed px-4">Consolidated financial and operations report for Q2 FY2026 is currently operational.</p>
                             <button className="w-full py-4 bg-white rounded-2xl font-black text-[10px] text-primary uppercase tracking-widest shadow-xl shadow-primary/30 active:scale-95 transition-all">Download Master Report</button>
                        </div>
                    </Card>
                </aside>
            </div>
        </div>
    </div>
  );
}
