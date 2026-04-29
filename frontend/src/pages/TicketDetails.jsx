import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, Clock, MapPin, User, Download, Printer, ArrowLeft, CheckCircle, Info, Zap, ShieldCheck, QrCode, ChevronRight } from 'lucide-react';
import api from '../services/api';
import { Card, Button, Badge, Logo } from '../components/ui';
import { downloadAsPDF } from '../services/pdfExport';

export default function TicketDetails() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const ticketRef = useRef(null);

  useEffect(() => {
    api.get(`/bookings/${bookingId}`)
      .then(({ data }) => setBooking(data))
      .catch(() => alert('Failed to load ticket'))
      .finally(() => setLoading(false));
  }, [bookingId]);

  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    setDownloading(true);
    try {
      await downloadAsPDF(ticketRef.current, `BTBS-Ticket-${booking.booking_reference}`);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF: ' + err.message);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return (
     <div className="flex-grow pt-32 flex flex-col items-center justify-center min-h-[70vh] bg-surface text-center">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="text-primary opacity-20">
        <QrCode size={80} strokeWidth={1} />
      </motion.div>
      <h2 className="mt-8 text-xl font-black font-headline text-on-surface tracking-tight">Decrypting your e-ticket...</h2>
    </div>
  );

  if (!booking) return (
    <div className="flex-grow pt-40 container flex justify-center">
        <Card className="text-center !p-16 max-w-lg !rounded-[2.5rem]">
            <div className="w-20 h-20 bg-error-container/10 rounded-full flex items-center justify-center mx-auto mb-8 text-error">
                <Info size={40} />
            </div>
            <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Ticket Missing</h2>
            <p className="text-on-surface-variant font-medium mb-10 opacity-70">The requested voyage record could not be located in our archives.</p>
            <Button variant="primary" onClick={() => navigate('/')} className="mx-auto">Fleet Headquarters</Button>
        </Card>
    </div>
  );

  const schedule = booking.schedule;

  // Map booked seats to passengers for display
  const bookedSeats = booking.bookedSeats || [];
  const seatMap = {};
  bookedSeats.forEach(bs => {
    seatMap[bs.seat_id] = bs.seat?.seat_number || bs.seat_number || '—';
  });

  return (
    <div className="flex-grow bg-surface min-h-screen pt-32 px-6 pb-24 relative overflow-hidden">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-4xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate('/bookings/history')} className="w-12 h-12 rounded-full border border-outline-variant/10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all">
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Voyage Receipt</span>
                        <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface tracking-tighter leading-none">Your <span className="text-primary italic">E-Ticket</span></h1>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={handlePrint}
                        className="px-6 py-3 rounded-xl bg-surface-container-high font-black text-[10px] uppercase tracking-widest text-on-surface flex items-center gap-2 hover:bg-surface-container transition-all"
                    >
                        <Printer size={16} /> Print
                    </button>
                    <button 
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        className="px-6 py-3 rounded-xl bg-primary font-black text-[10px] uppercase tracking-widest text-white flex items-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-all disabled:opacity-50"
                    >
                        {downloading ? (
                            <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}><Download size={16} /></motion.div> Generating...</>
                        ) : (
                            <><Download size={16} /> Download PDF</>
                        )}
                    </button>
                </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                {/* This ref wraps the printable/downloadable ticket area */}
                <div ref={ticketRef}>
                <Card className="!p-0 !rounded-[3rem] bg-white border border-outline-variant/10 shadow-2xl overflow-hidden relative" hover={false}>
                    {/* Ticket Header (Dark) */}
                    <div className="bg-primary p-12 text-center relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 text-white pointer-events-none">
                            <Ticket size={300} strokeWidth={0.5} />
                        </div>
                        <div className="relative z-10 flex flex-col items-center">
                            <Logo className="mb-8 scale-110 !text-white" />
                            <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Boarding Token</div>
                            <div className="text-4xl md:text-6xl font-black text-white tracking-[0.1em] font-headline mb-8 flex items-center gap-6 whitespace-nowrap overflow-hidden">
                                {schedule?.route?.source_city} <ChevronRight className="opacity-20" size={40} /> {schedule?.route?.destination_city}
                            </div>
                            <div className="bg-white/10 backdrop-blur-md px-10 py-5 rounded-2xl border border-white/10 text-white">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] block mb-1 opacity-60">Reference Number</span>
                                <span className="text-2xl font-black font-headline tracking-widest">{booking.booking_reference}</span>
                            </div>
                        </div>
                    </div>

                    {/* Perforation Line Visualization */}
                    <div className="h-0.5 border-t-2 border-dashed border-outline-variant/20 mx-10 relative">
                        <div className="absolute left-[-50px] top-[-25px] w-12 h-12 rounded-full bg-surface shadow-inner" />
                        <div className="absolute right-[-50px] top-[-25px] w-12 h-12 rounded-full bg-surface shadow-inner" />
                    </div>

                    {/* Ticket Details Body */}
                    <div className="p-12 md:p-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                            <div className="space-y-2">
                                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-50">Departure Time</div>
                                <div className="flex items-center gap-3">
                                    <Clock size={16} className="text-primary" />
                                    <span className="text-lg font-black text-on-surface">{schedule?.departure_time}</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-50">Estimated Arrival</div>
                                <div className="flex items-center gap-3">
                                    <Clock size={16} className="text-primary" />
                                    <span className="text-lg font-black text-on-surface">{schedule?.arrival_time}</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-50">Assigned Coach</div>
                                <div className="flex items-center gap-3">
                                    <Zap size={16} className="text-primary" />
                                    <span className="text-lg font-black text-on-surface">{schedule?.bus?.bus_name}</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-50">Travel Date</div>
                                <div className="flex items-center gap-3">
                                    <span className="text-lg font-black text-on-surface">{new Date(schedule?.travel_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Passenger Table */}
                        <div>
                            <div className="text-[11px] font-black text-on-surface uppercase tracking-[0.2em] mb-8 pb-4 border-b border-outline-variant/10">Guest Manifest</div>
                            <div className="space-y-4">
                                {booking.passengers?.map((p, i) => (
                                    <div key={i} className="bg-surface-container-low/30 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-6 border border-outline-variant/5">
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm border border-outline-variant/5">
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <div className="text-sm font-black text-on-surface">{p.name}</div>
                                                <div className="text-[10px] font-bold text-on-surface-variant opacity-50 uppercase tracking-widest">{p.age} Years • {p.gender}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-right">
                                                <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-40 mb-1">Seat</div>
                                                <div className="text-base font-black text-primary">{bookedSeats[i]?.seat?.seat_number || '—'}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest opacity-40 mb-1">Type</div>
                                                <Badge variant="outline" className="!text-[9px] !px-3">{schedule?.bus?.bus_type || 'PREMIUM'}</Badge>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Fare Summary */}
                        <div className="mt-12 pt-8 border-t border-outline-variant/10 flex justify-between items-center">
                            <div>
                                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40 mb-1">Total Fare Paid</div>
                                <div className="text-3xl font-black text-primary tracking-tighter italic">₹{Number(booking.total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                            </div>
                            <Badge variant={booking.booking_status === 'Confirmed' ? 'accent' : 'outline'} className="!py-2 !px-5 !text-xs !font-black">
                                {booking.booking_status === 'Confirmed' && <CheckCircle size={14} className="mr-1" />}
                                {booking.booking_status}
                            </Badge>
                        </div>

                        {/* QR / Footer */}
                        <div className="mt-20 pt-16 border-t border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-12">
                            <div className="flex-grow space-y-4">
                                <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
                                    <ShieldCheck size={16} /> Authorized Travel Document
                                </div>
                                <p className="text-[10px] font-medium text-on-surface-variant opacity-60 leading-relaxed max-w-sm">
                                    This e-ticket is valid for the specified journey. Please present this digital or printed version at the boarding gate along with a valid photo identification document.
                                </p>
                            </div>
                            <div className="p-4 bg-white border border-outline-variant/10 rounded-3xl shadow-sm text-center">
                                <div className="w-24 h-24 bg-surface-container-high rounded-2xl flex items-center justify-center mb-3">
                                    <QrCode size={64} strokeWidth={1.5} className="text-primary" />
                                </div>
                                <span className="text-[8px] font-black uppercase tracking-widest opacity-40">Scan to Board</span>
                            </div>
                        </div>
                    </div>
                </Card>
                </div>

                <div className="mt-12 text-center text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-40 flex items-center justify-center gap-6">
                    <span>Generated: {new Date(booking.booking_date).toLocaleString()}</span>
                    <span>•</span>
                    <span>Gate: E-12 Premium Lounge</span>
                </div>
            </motion.div>
        </div>
    </div>
  );
}
