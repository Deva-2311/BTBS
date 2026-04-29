import { useState, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, History, Search, Download, Share2, CheckCircle, ArrowLeft, Info, MapPin, Armchair, ChevronRight, Clock } from 'lucide-react';
import { Card, Button, Badge } from '../components/ui';
import { downloadAsPDF } from '../services/pdfExport';

export default function BookingConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { booking, payment } = state || {};
  const [downloading, setDownloading] = useState(false);
  const confirmRef = useRef(null);

  const handleDownloadPDF = async () => {
    if (!confirmRef.current || !booking) return;
    setDownloading(true);
    try {
      await downloadAsPDF(confirmRef.current, `BTBS-Confirmation-${booking.booking_reference}`);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF: ' + err.message);
    } finally {
      setDownloading(false);
    }
  };

  if (!booking) return (
    <div className="flex-grow pt-40 container flex justify-center">
        <Card className="text-center !p-16 max-w-lg !rounded-[2.5rem]">
            <div className="w-20 h-20 bg-error-container/10 rounded-full flex items-center justify-center mx-auto mb-8 text-error">
                <Info size={40} />
            </div>
            <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Transaction Expired</h2>
            <p className="text-on-surface-variant font-medium mb-10 opacity-70">Your payment confirmation session has expired. Check your history or contact support.</p>
            <Button variant="primary" onClick={() => navigate('/')} className="mx-auto">Return Home</Button>
        </Card>
    </div>
  );

  return (
    <div className="flex-grow bg-surface min-h-screen pt-32 px-6 pb-24 relative overflow-hidden">
        <div className="voyager-glow-center opacity-40 shrink-0" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 15 }}
            >
                <div className="flex flex-col items-center mb-12">
                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-emerald-500/20">
                        <CheckCircle size={40} className="text-white" strokeWidth={3} />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black font-headline text-on-surface tracking-tighter mb-4 leading-none text-center">
                        Booking <span className="text-primary italic">Confirmed!</span>
                    </h1>
                    <p className="text-on-surface-variant font-medium text-lg opacity-60 max-w-lg">
                        Your journey with Voyager Premium has been secured. We've sent a confirmation email with your itinerary.
                    </p>
                </div>

                {/* Booking Reference Card (Dark) */}
                <div ref={confirmRef}>
                <Card className="!bg-primary !p-10 !rounded-[2.5rem] shadow-2xl relative overflow-hidden mb-8" hover={false}>
                    <div className="relative z-10 text-center">
                        <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] block mb-4">Booking Reference</span>
                        <h2 className="text-5xl md:text-6xl font-black text-white tracking-[0.2em] font-headline drop-shadow-lg leading-none">
                            {booking.booking_reference}
                        </h2>
                    </div>
                    {/* Perforation Effect */}
                    <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-12 h-12 bg-surface rounded-full shadow-inner" />
                    <div className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-12 h-12 bg-surface rounded-full shadow-inner" />
                </Card>

                {/* Journey Details Card */}
                <Card className="!p-10 !rounded-[2.5rem] bg-surface-container-low/40 backdrop-blur-sm shadow-none border border-outline-variant/10 mb-12">
                    <div className="flex flex-col md:flex-row gap-12 items-stretch">
                        <div className="flex-grow space-y-8">
                             <div className="flex items-start gap-5 text-left group">
                                <div className="p-3 bg-white rounded-xl text-primary shrink-0 shadow-sm border border-outline-variant/5">
                                    <MapPin size={18} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Departure</div>
                                    <div className="text-lg font-black text-on-surface leading-tight">{booking.schedule?.route?.source_city}</div>
                                    <div className="text-xs font-bold text-primary mt-0.5">Primary Transit Hub</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-5 text-left">
                                <div className="p-3 bg-white rounded-xl text-primary shrink-0 shadow-sm border border-outline-variant/5">
                                    <MapPin size={18} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Arrival</div>
                                    <div className="text-lg font-black text-on-surface leading-tight">{booking.schedule?.route?.destination_city}</div>
                                    <div className="text-xs font-bold text-primary mt-0.5">Destination Transit Hub</div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 border-t md:border-t-0 md:border-l border-outline-variant/20 pt-8 md:pt-0 md:pl-12 text-left shrink-0">
                            <div>
                                <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-2 opacity-50">Timing</div>
                                <div className="flex items-center gap-2 font-black text-on-surface">
                                    <Clock size={14} className="text-primary" /> {booking.schedule?.departure_time}
                                </div>
                            </div>
                            <div>
                                <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-2 opacity-50">Seats</div>
                                <div className="flex items-center gap-2 font-black text-on-surface">
                                    <Armchair size={14} className="text-primary" /> {booking.passengers?.map(p => p.seat_number).join(', ')}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                    <Link to={`/ticket/${booking.booking_id}`} className="w-full sm:w-auto">
                        <Button variant="primary" className="!rounded-full !px-12 !py-5 w-full shadow-2xl">
                             <Ticket size={20} strokeWidth={2.5} />
                             <span>View Ticket</span>
                        </Button>
                    </Link>
                    <button 
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        className="w-full sm:w-auto px-12 py-5 bg-surface-container-high rounded-full font-black text-[11px] uppercase tracking-widest text-on-surface flex items-center justify-center gap-3 hover:bg-surface-container transition-all disabled:opacity-50"
                    >
                        {downloading ? (
                            <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}><Download size={20} /></motion.div> Generating...</>
                        ) : (
                            <><Download size={20} /><span>Download PDF</span></>
                        )}
                    </button>
                </div>

                <div className="flex flex-col items-center opacity-60">
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest flex items-center gap-3 mb-2">
                         <Info size={14} /> Need to make changes? Visit <Link to="/bookings/history" className="text-primary underline">My Trips</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    </div>
  );
}
