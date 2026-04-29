import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Armchair, ChevronRight, Info, Zap, User, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { Card, Button, Badge, PriceSummary } from '../components/ui';

export default function SeatSelection() {
  const { scheduleId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const schedule = state?.schedule;
  const fare = state?.fare || 0;

  const [allSeats, setAllSeats]     = useState([]);
  const [bookedIds, setBookedIds]   = useState([]);
  const [selected, setSelected]     = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    if (!schedule) return;
    setLoading(true);
    api.get(`/seats/bus/${schedule.bus_id}`)
      .then(({ data }) => {
        setAllSeats(data);
        // Simulate some booked seats for the prototype feel
        setBookedIds([101, 105, 112, 115, 120]); 
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [schedule]);

  const toggleSeat = (seat) => {
    if (bookedIds.includes(seat.seat_id)) return;
    setSelected((prev) =>
      prev.find((s) => s.seat_id === seat.seat_id)
        ? prev.filter((s) => s.seat_id !== seat.seat_id)
        : [...prev, seat]
    );
  };

  const proceed = () => {
    navigate('/passengers', {
      state: { schedule, selected, totalFare: fare * selected.length },
    });
  };

  if (!schedule) return (
    <div className="flex-grow pt-40 container flex justify-center">
        <Card className="text-center !p-16 max-w-lg !rounded-[2.5rem]">
            <div className="w-20 h-20 bg-error-container/10 rounded-full flex items-center justify-center mx-auto mb-8 text-error">
                <Info size={40} />
            </div>
            <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Session Expired</h2>
            <p className="text-on-surface-variant font-medium mb-10 opacity-70">Your selection session has timed out. Please restart the booking process.</p>
            <Button variant="primary" onClick={() => navigate('/search')} className="mx-auto">Return to Search</Button>
        </Card>
    </div>
  );

  const Seat = ({ seat }) => {
    const isBooked   = bookedIds.includes(seat.seat_id);
    const isSelected = selected.find((s) => s.seat_id === seat.seat_id);
    
    return (
      <motion.button
        whileHover={!isBooked ? { scale: 1.05, y: -2 } : {}}
        whileTap={!isBooked ? { scale: 0.95 } : {}}
        disabled={isBooked}
        className={`relative w-14 h-16 rounded-xl flex flex-col items-center justify-center transition-all duration-300 ${
          isBooked 
            ? 'bg-surface-container-high/40 text-outline/30 cursor-not-allowed border border-outline-variant/5' 
            : isSelected 
              ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 border-primary' 
              : 'bg-white border-2 border-surface-container-high text-on-surface/40 hover:border-primary/30 hover:text-primary group'
        }`}
        onClick={() => toggleSeat(seat)}
      >
        <User size={20} fill={isSelected ? "currentColor" : "none"} strokeWidth={isSelected ? 1.5 : 2.5} />
        <span className="text-[9px] font-black uppercase mt-1 opacity-60 tracking-tighter">{seat.seat_number}</span>
      </motion.button>
    );
  };

  // Group seats by row for 2x1 layout
  const rows = [];
  const sortedSeats = [...allSeats].sort((a,b) => a.seat_id - b.seat_id);
  for(let i=0; i<sortedSeats.length; i+=3) {
      rows.push(sortedSeats.slice(i, i+3));
  }

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="mb-12">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Step 02 — Seat Selection</span>
                <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline mb-4">
                    Choose your <span className="text-primary italic">premium comfort</span>
                </h1>
                <p className="text-on-surface-variant font-medium opacity-60 max-w-2xl">
                    Experience the pinnacle of travel with our Voyager Elite cabin layout. Select your preferred seat for the journey from {schedule.route.source_city} to {schedule.route.destination_city}.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start pb-20">
                {/* Left: Seat Selection Map */}
                <div className="space-y-12">
                     {/* Legend */}
                    <div className="flex gap-10 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-lg border-2 border-surface-container-high"></div>
                            <span>Available</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-lg bg-primary"></div>
                            <span className="text-primary">Selected</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-lg bg-surface-container-high opacity-40"></div>
                            <span>Booked</span>
                        </div>
                    </div>

                    <Card className="!p-12 !rounded-[3rem] bg-surface-container-low/40 backdrop-blur-sm shadow-none border border-outline-variant/5">
                        <div className="max-w-[340px] mx-auto bg-surface-container-lowest/80 rounded-[2.5rem] p-10 border border-outline-variant/10 shadow-inner relative">
                             {/* Front of Vehicle Indicator */}
                            <div className="flex flex-col items-center mb-16 opacity-30">
                                <div className="w-12 h-1 bg-outline-variant rounded-full mb-2" />
                                <div className="text-[9px] font-black uppercase tracking-[0.3em]">Front of Vehicle</div>
                            </div>

                            <div className="space-y-6">
                                {rows.map((row, rid) => (
                                    <div key={rid} className="flex justify-between items-center px-2">
                                        <div className="flex gap-4">
                                            {row[0] && <Seat seat={row[0]} />}
                                            {row[1] && <Seat seat={row[1]} />}
                                        </div>
                                        <div className="px-6 text-[9px] font-black text-outline/30 uppercase tracking-widest bg-surface/50 py-1 rounded-full">Aisle</div>
                                        {row[2] && <Seat seat={row[2]} />}
                                    </div>
                                ))}
                            </div>

                             {/* Emergency Exit */}
                            <div className="mt-16 flex items-center justify-between opacity-30 px-2">
                                <div className="text-[8px] font-black uppercase tracking-widest">Emergency Exit</div>
                                <div className="flex-grow mx-4 h-px bg-dashed border-t border-outline-variant" />
                                <div className="text-[8px] font-black uppercase tracking-widest">Emergency Exit</div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right: Summary Sidebar */}
                <aside className="space-y-8 sticky top-32">
                    <Card className="!p-10 !rounded-[2.5rem] shadow-diffusion border-none" hover={false}>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-10 opacity-70">Booking Summary</h3>
                        
                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                    <Zap size={20} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Route Selected</div>
                                    <div className="text-base font-black text-on-surface leading-tight">
                                        {schedule.route.source_city} &rarr; {schedule.route.destination_city}
                                    </div>
                                    <div className="text-xs font-bold text-primary mt-1">{schedule.bus.bus_name} • {schedule.departure_time}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                    <Armchair size={20} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Selected Seats</div>
                                    <div className="text-base font-black text-on-surface">
                                        {selected.length > 0 ? selected.map(s => s.seat_number).join(', ') : 'None selected'}
                                    </div>
                                    {selected.length > 0 && <div className="text-xs font-bold text-primary mt-1">{selected.length} {selected.length === 1 ? 'Guest' : 'Guests'}</div>}
                                </div>
                            </div>
                        </div>

                        <div className="pt-10 border-t border-outline-variant/30 flex justify-between items-end mb-10">
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Total Amount</div>
                                <div className="text-4xl font-black text-primary tracking-tighter italic leading-none">₹{(fare * selected.length).toFixed(0)}</div>
                            </div>
                        </div>

                        <Button 
                            variant="primary" 
                            className="w-full !rounded-[1.5rem] !py-5"
                            disabled={selected.length === 0}
                            onClick={proceed}
                        >
                            <span>Confirm Seats</span>
                            <ArrowRight size={18} strokeWidth={3} />
                        </Button>
                        
                        <div className="mt-6 text-center">
                            <p className="text-[10px] font-bold text-on-surface-variant opacity-50 leading-relaxed px-4">
                                By clicking confirm, you agree to our Carrier Rules and seating policies for premium travel.
                            </p>
                        </div>
                    </Card>

                    <Card className="!bg-primary !p-8 !rounded-[2.5rem] relative overflow-hidden group" hover={false}>
                        <div className="relative z-10">
                             <h4 className="text-lg font-black text-white mb-2 leading-tight">Elite Membership</h4>
                             <p className="text-white/60 text-xs font-medium mb-6">Join Voyager Elite today and save 15% on all Washington routes.</p>
                             <button className="text-[10px] font-black text-white uppercase tracking-widest border-b-2 border-white/20 pb-1 group-hover:border-white transition-all">Learn More</button>
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all pointer-events-none" />
                    </Card>
                </aside>
            </div>
        </div>
    </div>
  );
}
