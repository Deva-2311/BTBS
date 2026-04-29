import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Clock, Wind, Zap, AlertCircle, ChevronRight, Filter, RotateCcw, Wifi, BatteryCharging, Coffee, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { Card, Button, Badge, JourneyTimeline } from '../components/ui';

export default function BusList() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const source = params.get('source');
  const destination = params.get('destination');
  const date = params.get('date');

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering State
  const [priceRange, setPriceRange] = useState(2000); // Max price
  const [timeFilter, setTimeFilter] = useState('all'); // 'morning', 'afternoon', 'night', 'all'
  const [busTypes, setBusTypes] = useState([]);
  const [amenities, setAmenities] = useState([]);

  useEffect(() => {
    if (!source || !destination || !date) return;
    setLoading(true);
    api.get(`/schedules?source=${source}&destination=${destination}&date=${date}`)
      .then(({ data }) => setBuses(data))
      .catch(() => setError('Failed to retrieve schedules'))
      .finally(() => setLoading(false));
  }, [source, destination, date]);

  const filteredBuses = useMemo(() => {
    return buses.filter(bus => {
      const fare = bus.route?.base_fare * bus.fare_multiplier;
      const hour = parseInt(bus.departure_time.split(':')[0]);
      
      const matchesPrice = fare <= priceRange;
      const matchesTime = timeFilter === 'all' || 
        (timeFilter === 'morning' && hour >= 6 && hour < 12) ||
        (timeFilter === 'afternoon' && hour >= 12 && hour < 18) ||
        (timeFilter === 'night' && (hour >= 18 || hour < 6));
      const matchesType = busTypes.length === 0 || busTypes.includes(bus.bus?.bus_type);
      
      return matchesPrice && matchesTime && matchesType;
    });
  }, [buses, priceRange, timeFilter, busTypes]);

  const toggleType = (type) => {
    setBusTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  if (loading) return (
    <div className="flex-grow pt-32 flex flex-col items-center justify-center min-h-[70vh] bg-surface">
      <div className="relative">
        <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }} 
            className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center text-primary">
            <Bus size={24} />
        </div>
      </div>
      <h2 className="mt-8 text-xl font-black font-headline text-on-surface tracking-tight">Scanning for available departures...</h2>
      <p className="text-on-surface-variant font-medium opacity-60 mt-2">Connecting to Voyager Fleet control</p>
    </div>
  );

  return (
    <div className="flex-grow pt-24 bg-surface min-h-screen relative overflow-hidden">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            {/* Header Content */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 text-center">
                <div className="text-left">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline">{source}</span>
                        <ChevronRight className="text-primary/40" size={32} strokeWidth={3} />
                        <span className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline">{destination}</span>
                    </div>
                    <div className="flex items-center gap-4 text-on-surface-variant font-bold text-sm tracking-wide opacity-70 italic">
                        <span>{new Date(date).toLocaleDateString('en-US', { dateStyle: 'full' })}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                        <span>1 Passenger</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                        <span>Elite Transit</span>
                    </div>
                </div>
                <Button variant="outline" className="!rounded-full !px-8 border-primary/20 hover:border-primary/40" onClick={() => navigate('/search')}>
                    Edit Search
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 items-start">
                {/* Sidebar Filter */}
                <aside className="bg-surface-container-lowest/60 backdrop-blur-md rounded-[2.5rem] p-8 space-y-10 border border-outline-variant/10 shadow-sm top-32 sticky">
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface">Filters</h4>
                            <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:opacity-70 transition-opacity flex items-center gap-1.5"
                                onClick={() => { setTimeFilter('all'); setPriceRange(2000); setBusTypes([]); }}>
                                <RotateCcw size={12} /> Reset
                            </button>
                        </div>
                        
                        <div className="space-y-10">
                            {/* Price Range */}
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Price Range</label>
                                <input 
                                    type="range" 
                                    min="200" 
                                    max="2000" 
                                    className="w-full h-1.5 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                                />
                                <div className="flex justify-between text-xs font-black text-on-surface">
                                    <span>₹200</span>
                                    <span>₹{priceRange}</span>
                                </div>
                            </div>

                            {/* Departure Time */}
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Departure Time</label>
                                <div className="grid grid-cols-1 gap-2">
                                    {[
                                        { id: 'morning', label: 'Morning', time: '6am - 12pm' },
                                        { id: 'afternoon', label: 'Afternoon', time: '12pm - 6pm' },
                                        { id: 'night', label: 'Night', time: '6pm - 6am' },
                                        { id: 'all', label: 'All Times', time: 'Anytime' }
                                    ].map(t => (
                                        <button 
                                            key={t.id}
                                            onClick={() => setTimeFilter(t.id)}
                                            className={`p-4 rounded-2xl text-left border transition-all duration-300 ${
                                                timeFilter === t.id 
                                                ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                                                : 'bg-surface-container-high/40 border-outline-variant/5 text-on-surface hover:bg-surface-container-high'
                                            }`}
                                        >
                                            <div className="text-[10px] font-black uppercase tracking-widest leading-none mb-1 opacity-70">{t.label}</div>
                                            <div className="text-xs font-bold whitespace-nowrap">{t.time}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Bus Type */}
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Bus Type</label>
                                <div className="space-y-3">
                                    {['AC Sleeper', 'Luxury Seater', 'Executive Seater', 'Premium Economy'].map(type => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative">
                                                <input 
                                                    type="checkbox" 
                                                    className="peer hidden" 
                                                    checked={busTypes.includes(type)}
                                                    onChange={() => toggleType(type)}
                                                />
                                                <div className="w-5 h-5 rounded-md border-2 border-outline-variant peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                                                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                                                </div>
                                            </div>
                                            <span className="text-sm font-bold text-on-surface-variant group-hover:text-primary transition-colors">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Amenities Icons */}
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Amenities</label>
                                <div className="flex flex-wrap gap-2">
                                    <div className="p-2 bg-surface-container-high/60 rounded-lg text-on-surface-variant"><Wifi size={16} /></div>
                                    <div className="p-2 bg-surface-container-high/60 rounded-lg text-on-surface-variant"><BatteryCharging size={16} /></div>
                                    <div className="p-2 bg-surface-container-high/60 rounded-lg text-on-surface-variant"><Coffee size={16} /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="space-y-8 pb-20">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-black text-on-surface font-headline tracking-tight">Available Departures</h2>
                        <span className="text-xs font-black text-on-surface-variant opacity-60 uppercase tracking-widest">Showing {filteredBuses.length} options</span>
                    </div>

                    {error && (
                        <Card className="!bg-error-container/10 border border-error/20 text-center py-20 !rounded-[2.5rem] shadow-none">
                            <AlertCircle className="text-error mx-auto mb-6" size={56} />
                            <h3 className="text-2xl font-black text-on-surface font-headline mb-4">{error}</h3>
                            <p className="text-on-surface-variant font-medium">Please refine your search and try again.</p>
                        </Card>
                    )}

                    {!error && filteredBuses.length === 0 && (
                        <Card className="text-center py-32 !rounded-[2.5rem] bg-surface-container-low shadow-none border-none">
                            <div className="text-6xl mb-8">🔭</div>
                            <h3 className="text-2xl font-black font-headline text-on-surface mb-4 tracking-tight">Fleet Not Found</h3>
                            <p className="text-on-surface-variant font-medium mb-12 max-w-sm mx-auto opacity-70">
                                No voyages meet your current criteria. Adjust your filters or explore alternate dates.
                            </p>
                            <Button variant="outline" onClick={() => { setTimeFilter('all'); setPriceRange(2000); setBusTypes([]); }} className="mx-auto border-outline-variant uppercase">
                                Clear All Filters
                            </Button>
                        </Card>
                    )}

                    <AnimatePresence mode="popLayout">
                        {filteredBuses.map((s, i) => {
                            const fare = (s.route?.base_fare * s.fare_multiplier).toFixed(0);
                            return (
                                <motion.div
                                    key={s.schedule_id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <div className="group relative bg-surface-container-lowest/80 backdrop-blur-sm rounded-[2.5rem] p-1 border border-outline-variant/10 shadow-sm hover:shadow-diffusion transition-all duration-700">
                                        <div className="flex flex-col md:flex-row items-stretch">
                                            {/* Bus Logo Area */}
                                            <div className="md:w-20 bg-surface-container-high/40 rounded-[2.2rem] m-2 flex flex-col items-center justify-center text-primary/40 group-hover:text-primary transition-colors duration-500">
                                                <Bus size={32} strokeWidth={2.5} />
                                            </div>

                                            {/* Details Area */}
                                            <div className="flex-grow p-8 px-10">
                                                <div className="flex flex-wrap gap-4 items-center mb-10">
                                                    <h3 className="text-2xl font-black font-headline text-on-surface tracking-tight">{s.bus?.bus_name}</h3>
                                                    <div className="flex gap-2">
                                                        <Badge variant="outline">{s.bus?.bus_type}</Badge>
                                                        <Badge variant="accent" className="bg-primary/5 text-primary border-none">⭐ 4.8</Badge>
                                                    </div>
                                                </div>

                                                <JourneyTimeline 
                                                    source={source} 
                                                    destination={destination} 
                                                    depTime={s.departure_time} 
                                                    arrTime={s.arrival_time || '18:45'} // Fallback for prototype
                                                    className="mb-0"
                                                />
                                                
                                                <div className="flex gap-6 mt-8 opacity-40">
                                                    <Wifi size={14} />
                                                    <BatteryCharging size={14} />
                                                    <Wind size={14} />
                                                    <Coffee size={14} />
                                                </div>
                                            </div>

                                            {/* Pricing Area */}
                                            <div className="md:w-[280px] border-l border-outline-variant/10 p-10 flex flex-col justify-center items-center text-center">
                                                <div className="mb-2">
                                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant block mb-1 opacity-50">Starting from</span>
                                                    <div className="flex items-center justify-center gap-1">
                                                        <span className="text-sm font-bold text-primary">₹</span>
                                                        <span className="text-5xl font-black font-headline leading-none text-on-surface italic">{fare}</span>
                                                    </div>
                                                </div>
                                                <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-8 mt-2">
                                                    Only {s.available_seats} seats left!
                                                </div>
                                                <Button 
                                                    variant="primary" 
                                                    className="w-full !rounded-2xl !py-4"
                                                    onClick={() => navigate(`/seats/${s.schedule_id}`, { state: { schedule: s, fare: +fare } })}
                                                >
                                                    Select Seats
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    </div>
  );
}
