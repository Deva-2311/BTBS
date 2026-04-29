import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Search, Clock, MapPin, ChevronRight, XCircle, AlertCircle, User, CreditCard, Compass, Route, Settings, LogOut, Info, Zap, Star, Bus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Card, Button, Badge } from '../components/ui';

export default function BookingHistory() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [activeTab, setActiveTab] = useState('ALL');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    setLoading(true);
    api.get(`/bookings/user/${user.user_id}`)
      .then(({ data }) => setBookings(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const cancel = async (id) => {
    if (!confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) return;
    setCancelling(id);
    try {
      await api.post('/cancellations', { booking_id: id, reason: 'User cancellation' });
      setBookings((prev) =>
        prev.map((b) => b.booking_id === id ? { ...b, booking_status: 'Cancelled' } : b)
      );
    } catch (err) {
      alert('Cancellation failed. Please contact support.');
    } finally { setCancelling(null); }
  };

  const filteredBookings = bookings.filter(b => {
      if (activeTab === 'ALL') return true;
      if (activeTab === 'UPCOMING') return b.booking_status === 'Confirmed' && new Date(b.schedule?.travel_date) >= new Date();
      if (activeTab === 'COMPLETED') return b.booking_status === 'Confirmed' && new Date(b.schedule?.travel_date) < new Date();
      if (activeTab === 'CANCELLED') return b.booking_status === 'Cancelled';
      return true;
  });

  if (loading) return (
     <div className="flex-grow pt-32 flex flex-col items-center justify-center min-h-[70vh] bg-surface text-center">
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="text-primary opacity-20">
        <Ticket size={80} strokeWidth={1} />
      </motion.div>
      <h2 className="mt-8 text-xl font-black font-headline text-on-surface tracking-tight">Syncing your travel fleet...</h2>
    </div>
  );

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 items-start">
                
                {/* Sidebar Profile Area */}
                <aside className="space-y-6 top-32 sticky">
                    <Card className="!p-8 !rounded-[2.5rem] bg-surface-container-low/40 border border-outline-variant/10 shadow-none" hover={false}>
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 p-1 border-2 border-primary/20">
                                <img src={`https://ui-avatars.com/api/?name=${user?.full_name}&background=000666&color=fff`} className="w-full h-full rounded-full" />
                            </div>
                            <h3 className="text-lg font-black text-on-surface leading-tight">{user?.full_name}</h3>
                            <div className="text-[10px] font-black text-primary uppercase tracking-widest mt-1 opacity-60">Elite Voyager Status</div>
                            <Button variant="secondary" className="mt-6 !px-6 !py-2.5 !rounded-xl !text-[10px] w-full border border-primary/10">Upgrade to Gold</Button>
                        </div>

                        <nav className="space-y-1">
                            {[
                                { icon: Ticket, label: 'My Bookings', active: true },
                                { icon: CreditCard, label: 'Payment Methods' },
                                { icon: Route, label: 'Travel Credits' },
                                { icon: Compass, label: 'Saved Routes' },
                                { icon: Settings, label: 'Settings' },
                            ].map(item => (
                                <button key={item.label} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${item.active ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high/40'}`}>
                                    <item.icon size={16} strokeWidth={2.5} />
                                    {item.label}
                                </button>
                            ))}
                            <button onClick={logout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-error hover:bg-error/5 transition-all mt-4">
                                <LogOut size={16} strokeWidth={2.5} />
                                Logout
                            </button>
                        </nav>
                    </Card>
                </aside>

                {/* Main Content Area */}
                <main className="space-y-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-4">
                        <div>
                            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Activity Terminal</span>
                            <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline">My <span className="text-primary italic">Bookings</span></h1>
                        </div>
                        <div className="flex gap-2 p-1.5 bg-surface-container-high/40 backdrop-blur-md rounded-2xl border border-outline-variant/10">
                            {['ALL', 'UPCOMING', 'COMPLETED', 'CANCELLED'].map(tab => (
                                <button 
                                    key={tab} 
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-on-surface'}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredBookings.length === 0 ? (
                        <Card className="text-center py-32 !rounded-[3rem] bg-surface-container-low shadow-none border-none">
                            <div className="text-6xl mb-8 opacity-20 grayscale">🛸</div>
                            <h3 className="text-2xl font-black font-headline text-on-surface mb-4 tracking-tight">No Voyages Found</h3>
                            <p className="text-on-surface-variant font-medium mb-12 max-w-sm mx-auto opacity-70">
                                You haven't initiated any bookings in this category. Ready to plan your next elite journey?
                            </p>
                            <Button variant="primary" onClick={() => navigate('/search')} className="mx-auto !px-10">Inaugurate First Trip</Button>
                        </Card>
                    ) : (
                        <div className="space-y-8">
                            <AnimatePresence mode="popLayout">
                                {filteredBookings.map((b, i) => (
                                    <motion.div
                                        key={b.booking_id}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <Card className="!p-1 !rounded-[2.5rem] bg-white border border-outline-variant/5 shadow-sm overflow-hidden" hover={false}>
                                            <div className="flex flex-col md:flex-row items-stretch">
                                                <div className="flex-grow p-10 pr-12">
                                                    <div className="flex flex-wrap items-center gap-4 mb-8">
                                                        <Badge variant={b.booking_status === 'Confirmed' ? 'success' : 'outline'} className="shadow-none">
                                                            {b.booking_status}
                                                        </Badge>
                                                        <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">Booking Ref: #{b.booking_reference}</span>
                                                    </div>

                                                    <h3 className="text-3xl font-black font-headline text-on-surface tracking-tighter mb-4">
                                                        {b.schedule?.route?.source_city} &rarr; {b.schedule?.route?.destination_city}
                                                    </h3>
                                                    
                                                    <div className="flex items-center gap-6 text-on-surface-variant font-bold text-[11px] uppercase tracking-widest opacity-60">
                                                        <div className="flex items-center gap-2"><Clock size={14} className="text-primary" /> {new Date(b.schedule?.travel_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {b.schedule?.departure_time}</div>
                                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                                                        <div className="flex items-center gap-2"><Zap size={14} className="text-primary" /> {b.schedule?.bus?.bus_name}</div>
                                                    </div>

                                                    <div className="mt-10 flex gap-4">
                                                        <Button variant="outline" className="!rounded-xl !px-8 !py-3 !text-[11px]" onClick={() => navigate(`/ticket/${b.booking_id}`)}>View Details</Button>
                                                        <Button variant="ghost" className="!rounded-xl !px-8 !py-3 !text-[11px] opacity-70">Download Invoice</Button>
                                                        {b.booking_status === 'Confirmed' && (
                                                            <button 
                                                                onClick={() => cancel(b.booking_id)} 
                                                                disabled={cancelling === b.booking_id}
                                                                className="text-error font-black uppercase tracking-widest text-[10px] ml-4 hover:underline"
                                                            >
                                                                Cancel Booking
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="md:w-[240px] bg-surface-container-high/30 p-10 flex flex-col justify-center items-center text-center relative overflow-hidden">
                                                    <div className="relative z-10 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-2 opacity-50">
                                                        {b.booking_status === 'Cancelled' ? 'Refundable Amount' : 'Total Paid'}
                                                    </div>
                                                    <div className="relative z-10 text-4xl font-black text-on-surface italic tracking-tighter">
                                                        ₹{b.booking_status === 'Cancelled' && b.cancellation ? b.cancellation.refund_amount : b.total_amount}
                                                    </div>
                                                    {b.booking_status === 'Cancelled' && b.cancellation && (
                                                        <div className="relative z-10 mt-2 px-3 py-1 bg-primary/10 rounded-full text-[9px] font-black text-primary uppercase tracking-widest">
                                                            Refund Status: {b.cancellation.refund_status}
                                                        </div>
                                                    )}
                                                    <div className="absolute bottom-[-20%] right-[-10%] opacity-5 text-primary">
                                                        <Bus size={120} strokeWidth={1} />
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* Bottom Promo Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16 pb-20">
                        <Card className="!bg-primary/5 !p-10 !rounded-[2.5rem] border border-primary/10 shadow-none relative overflow-hidden group" hover={false}>
                            <h4 className="text-2xl font-black text-on-surface font-headline tracking-tight mb-4 group-hover:text-primary transition-colors">Need a Custom Route?</h4>
                            <p className="text-on-surface-variant font-medium text-sm leading-relaxed mb-8 opacity-70 max-w-[240px]">Our elite concierge service can arrange private transfers for your corporate group.</p>
                            <Button variant="primary" className="!rounded-full !px-8 !text-[10px]">Contact Concierge</Button>
                            <div className="absolute top-1/2 right-0 translate-x-1/3 -translate-y-1/2 opacity-5 text-primary group-hover:scale-110 transition-transform duration-700">
                                <Compass size={160} strokeWidth={1} />
                            </div>
                        </Card>

                        <Card className="!bg-primary !p-10 !rounded-[2.5rem] border-none shadow-diffusion relative overflow-hidden group" hover={false}>
                            <h4 className="text-2xl font-black text-white font-headline tracking-tight mb-4">Voyager Rewards</h4>
                            <p className="text-white/60 font-medium text-sm leading-relaxed mb-8 max-w-[240px]">You have 12,450 points available for your next luxury journey.</p>
                            <Button variant="dark" className="bg-white text-primary !rounded-full !px-8 !font-black !text-[10px]">Redeem Now</Button>
                            <div className="absolute top-1/2 right-0 translate-x-1/3 -translate-y-1/2 opacity-10 text-white group-hover:scale-110 transition-transform duration-700">
                                <Star size={160} strokeWidth={1} />
                            </div>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    </div>
  );
}
