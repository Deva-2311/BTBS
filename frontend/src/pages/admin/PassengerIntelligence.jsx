import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, AlertTriangle, CheckCircle2, XCircle, Users, TrendingUp, Ban, Clock } from 'lucide-react';
import api from '../../services/api';
import { Card } from '../../components/ui';

export default function PassengerIntelligence() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [cancelling, setCancelling] = useState(null); // booking_id being cancelled

  const load = () =>
    api.get('/bookings')
      .then(({ data }) => setBookings(data))
      .catch(() => {})
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking? Seats will be released and a refund record will be created.')) return;
    setCancelling(id);
    try {
      const { data } = await api.delete(`/bookings/${id}`);
      await load();
      window.alert(`Booking cancelled successfully.\nRefund Amount: ₹${data.refund_amount}\nRefund Status: ${data.new_status || 'Pending'}`);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to cancel booking. Please try again.';
      window.alert(msg);
    } finally {
      setCancelling(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return !q ? bookings : bookings.filter(b =>
      b.booking_reference?.toLowerCase().includes(q) ||
      b.user?.full_name?.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  const confirmed  = bookings.filter(b => b.booking_status === 'Confirmed').length;
  const cancelled  = bookings.filter(b => b.booking_status === 'Cancelled').length;
  const revenue    = bookings.filter(b => b.booking_status === 'Confirmed').reduce((s, b) => s + Number(b.total_amount || 0), 0);

  const statusStyles = {
    Confirmed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    Cancelled: 'bg-red-50 text-red-600 border border-red-200',
    Pending:   'bg-amber-50 text-amber-700 border border-amber-200',
  };

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24 px-6 md:px-12">
      <div className="voyager-glow-top opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="mb-12">
          <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Admin Control</span>
          <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">
            Passenger <span className="text-primary italic">Intelligence</span>
          </h1>
          <p className="text-on-surface-variant font-medium opacity-60 mt-3">
            Monitor and manage all passenger bookings. Click <strong>Cancel Booking</strong> to void a reservation.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card pd="p-7" hover={false} className="!rounded-[2rem] border border-outline-variant/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Users size={26} className="text-primary" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">Total Bookings</div>
                <div className="text-3xl font-black text-on-surface italic">{bookings.length}</div>
              </div>
            </div>
          </Card>
          <Card pd="p-7" hover={false} className="!rounded-[2rem] border border-outline-variant/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 size={26} className="text-emerald-600" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">Confirmed</div>
                <div className="text-3xl font-black text-emerald-600 italic">{confirmed}</div>
              </div>
            </div>
          </Card>
          <Card pd="p-7" hover={false} className="!rounded-[2rem] border border-outline-variant/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <TrendingUp size={26} className="text-primary" />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">Confirmed Revenue</div>
                <div className="text-3xl font-black text-primary italic">₹{revenue.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Table Card */}
        <Card className="!p-0 !rounded-[3rem] overflow-hidden border border-outline-variant/10" hover={false}>
          {/* Search bar */}
          <div className="p-7 border-b border-outline-variant/10 flex items-center gap-4 bg-surface-container-high/20">
            <Search size={16} className="text-on-surface-variant opacity-40 shrink-0" />
            <input
              placeholder="Filter by PNR or Passenger Name..."
              className="bg-transparent border-none focus:ring-0 text-sm font-bold text-on-surface placeholder:text-on-surface-variant placeholder:opacity-40 outline-none w-full"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="text-[9px] font-black text-on-surface-variant opacity-40 uppercase tracking-widest whitespace-nowrap">
              {filtered.length} records
            </span>
          </div>

          {loading ? (
            <div className="p-32 text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20 inline-block mb-6">
                <Zap size={48} strokeWidth={2} />
              </motion.div>
              <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">Loading Intelligence...</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-20 text-center text-on-surface-variant opacity-40 font-bold italic">No passenger records found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead className="bg-surface-container-high/30">
                  <tr>
                    {['PNR', 'Passenger', 'Route', 'Fare', 'Refund', 'Status', 'Action'].map(h => (
                      <th key={h} className="px-8 py-5 text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <AnimatePresence>
                    {filtered.map((row, i) => {
                      const travelDate = new Date(row.schedule?.travel_date);
                      const now = new Date();
                      const todayAtMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                      const isPast = travelDate < todayAtMidnight;
                      
                      return (
                        <motion.tr
                          key={row.booking_id}
                          id={`booking-row-${row.booking_id}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: isPast ? 0.7 : 1 }}
                          exit={{ opacity: 0 }}
                          className={`hover:bg-surface-container-low/30 transition-all duration-200 ${isPast ? 'grayscale-[0.4]' : ''}`}
                        >
                          <td className="px-8 py-5">
                            <span className="font-black text-primary tracking-widest text-sm">{row.booking_reference}</span>
                            {isPast && (
                                <div className="text-[8px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-40 mt-1">Archived Log</div>
                            )}
                          </td>
                        <td className="px-8 py-5">
                          <span className="font-bold text-on-surface">{row.user?.full_name || 'Walk-in'}</span>
                        </td>
                        <td className="px-8 py-5">
                          <span className="text-sm font-medium text-on-surface-variant">
                            {row.schedule?.route?.source_city} → {row.schedule?.route?.destination_city}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <span className="font-bold text-on-surface">₹{Number(row.total_amount).toLocaleString('en-IN')}</span>
                        </td>
                        <td className="px-8 py-5">
                          {row.cancellation ? (
                            <div className="flex flex-col">
                              <span className="font-bold text-primary text-xs">₹{Number(row.cancellation.refund_amount).toLocaleString('en-IN')}</span>
                              <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-40">{row.cancellation.refund_status}</span>
                            </div>
                          ) : (
                            <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-20">—</span>
                          )}
                        </td>
                        <td className="px-8 py-5">
                          <span className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${statusStyles[row.booking_status] || ''}`}>
                            {row.booking_status === 'Confirmed' && <CheckCircle2 size={11} />}
                            {row.booking_status === 'Cancelled' && <XCircle size={11} />}
                            {row.booking_status}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          {row.booking_status !== 'Cancelled' ? (
                            !isPast ? (
                              <motion.button
                                id={`cancel-btn-${row.booking_id}`}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => cancelBooking(row.booking_id)}
                                disabled={cancelling === row.booking_id}
                                className="flex items-center gap-2 px-5 py-2.5 bg-red-50 border border-red-200 text-red-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {cancelling === row.booking_id ? (
                                  <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}>
                                    <Zap size={12} />
                                  </motion.span>
                                ) : (
                                  <Ban size={12} strokeWidth={2.5} />
                                )}
                                {cancelling === row.booking_id ? 'Cancelling...' : 'Cancel Booking'}
                              </motion.button>
                            ) : (
                              <div className="flex items-center gap-2 text-on-surface-variant opacity-30">
                                <Clock size={12} />
                                <span className="text-[10px] font-black uppercase tracking-widest">History Log</span>
                              </div>
                            )
                          ) : (
                            <span className="text-[10px] font-black text-on-surface-variant opacity-30 uppercase tracking-widest">Voided</span>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
