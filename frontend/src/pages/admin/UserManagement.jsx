import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Users, Star, UserCheck, UserPlus, 
  Mail, Phone, Calendar, ArrowRight, Zap, Shield, Trash2
} from 'lucide-react';
import api from '../../services/api';
import { Card, Badge } from '../../components/ui';
import DecommissionModal from '../../components/ui/DecommissionModal';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [purging, setPurging] = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/users')
      .then(({ data }) => setUsers(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      await load();
      setPurging(null);
    } catch (err) {
      setPurging(null);
      window.alert(err?.response?.data?.message || 'Failed to delete personnel. Ensure they have no active booking history.');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return !q ? users : users.filter(u =>
      u.full_name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.phone?.toLowerCase().includes(q)
    );
  }, [users, search]);

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.is_active).length;
  const recentSignups = users.filter(u => {
    const created = new Date(u.created_at);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return created > thirtyDaysAgo;
  }).length;

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
      <div className="voyager-glow-top opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-12">
          <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Audience Intelligence</span>
          <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">
            Registered <span className="text-primary italic">Voyagers</span>
          </h1>
          <p className="text-on-surface-variant font-medium opacity-60 mt-3 max-w-2xl">
            Comprehensive audit of all personnel registered within the Voyager ecosystem. 
            Monitor passenger growth and engagement metrics in real-time.
          </p>
        </div>

        {/* Global Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { label: 'Total Base', value: totalUsers, icon: Users, color: 'primary' },
            { label: 'Active Status', value: activeUsers, icon: UserCheck, color: 'emerald' },
            { label: 'Recent Velocity', value: `+${recentSignups}`, icon: UserPlus, color: 'amber' }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="!p-10 !rounded-[2.5rem] bg-white border border-outline-variant/10 shadow-sm group" hover={false}>
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform`}>
                    <stat.icon size={28} strokeWidth={2.5} />
                  </div>
                  <Badge variant="accent" className="!bg-primary/5 !text-primary border-none text-[9px]">Verified Base</Badge>
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-50">{stat.label}</div>
                <div className="text-4xl font-black text-on-surface font-headline italic tracking-tighter leading-none">{stat.value}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Intelligence Table */}
        <Card className="!p-0 !rounded-[3rem] overflow-hidden border border-outline-variant/10 shadow-diffusion bg-white" hover={false}>
          <div className="p-8 border-b border-outline-variant/10 flex flex-col md:flex-row items-center gap-6 bg-surface-container-high/10">
            <div className="relative flex-grow w-full">
              <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" />
              <input
                placeholder="Query by Name, Email, or Communications channel..."
                className="w-full pl-16 pr-8 py-5 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10 focus:ring-2 focus:ring-primary/20 text-sm font-bold text-on-surface placeholder:text-on-surface-variant placeholder:opacity-40 outline-none transition-all"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4 shrink-0">
               <div className="h-10 w-px bg-outline-variant/20 hidden md:block" />
               <span className="text-[10px] font-black text-on-surface-variant opacity-40 uppercase tracking-widest whitespace-nowrap">
                 Showing {filtered.length} of {totalUsers} Personnel
               </span>
            </div>
          </div>

          {loading ? (
            <div className="py-40 text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20 inline-block mb-6">
                <Zap size={48} strokeWidth={2} />
              </motion.div>
              <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Syncing Intelligence...</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-32 text-center">
              <div className="text-4xl mb-6 opacity-20 grayscale">🔭</div>
              <h3 className="text-xl font-black font-headline text-on-surface mb-2 tracking-tight">No Personnel Located</h3>
              <p className="text-sm font-medium text-on-surface-variant opacity-60">Try adjusting your filters to locate the passenger.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead className="bg-surface-container-high/20 border-b border-outline-variant/10">
                  <tr>
                    {[
                      { l: 'Personnel', w: '30%' },
                      { l: 'Communications', w: '30%' },
                      { l: 'Enrolled On', w: '15%' },
                      { l: 'Status', w: '15%' },
                      { l: 'Operations', w: '10%' }
                    ].map(h => (
                      <th key={h.l} style={{ width: h.w }} className="px-10 py-6 text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black whitespace-nowrap">{h.l}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <AnimatePresence>
                    {filtered.map((u, i) => (
                      <motion.tr
                        key={u.user_id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="hover:bg-surface-container-low/40 transition-all duration-200 group"
                      >
                        <td className="px-10 py-7">
                          <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary font-black border border-outline-variant/10 overflow-hidden group-hover:scale-110 transition-transform shadow-sm">
                              <img src={`https://ui-avatars.com/api/?name=${u.full_name}&background=f8f9fa&color=000666`} alt="" className="w-full h-full" />
                            </div>
                            <div>
                              <div className="font-black text-on-surface tracking-tight leading-none mb-1.5">{u.full_name}</div>
                              <div className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">ID: VGR-{u.user_id.toString().padStart(4, '0')}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-10 py-7">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-on-surface-variant">
                              <Mail size={12} className="opacity-40" />
                              <span className="text-sm font-medium">{u.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-on-surface-variant opacity-60">
                              <Phone size={12} className="opacity-40" />
                              <span className="text-xs font-medium">{u.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-10 py-7">
                          <div className="flex items-center gap-2 text-on-surface-variant font-bold text-xs">
                            <Calendar size={14} className="text-primary opacity-60" />
                            {new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </div>
                        </td>
                        <td className="px-10 py-7">
                          <div className="flex items-center justify-between gap-4">
                            <Badge variant={u.is_active ? 'success' : 'outline'} className="shadow-none">
                              {u.is_active ? 'Active Status' : 'Inactive'}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-10 py-7">
                          <button 
                            onClick={() => setPurging(u)}
                            className="p-2.5 bg-error/5 text-error rounded-xl hover:bg-error hover:text-white transition-all shadow-sm group-hover:scale-105"
                            title="Purge Record"
                          >
                            <Trash2 size={14} strokeWidth={2.5} />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Action Footer */}
        <div className="mt-12 flex justify-end">
            <div className="flex items-center gap-3 px-6 py-4 bg-primary/5 rounded-[2rem] border border-primary/10">
                <Shield size={16} className="text-primary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Administrative Data Privacy Protocol Active</span>
            </div>
        </div>

        <DecommissionModal 
          isOpen={!!purging} 
          onClose={() => setPurging(null)} 
          onConfirm={() => del(purging.user_id)}
          title="Personnel Purge Protocol"
          message="You are about to permanently purge this personnel record from the registry. All historical metadata associated with this ID will be detached."
          itemName={purging?.full_name}
        />
      </div>
    </div>
  );
}
