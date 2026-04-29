import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, CreditCard, Ticket, Clock, Zap, MapPin, ArrowRight, Star, Heart, Compass } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Badge, Logo } from '../components/ui';
import api from '../services/api';

// Cache cities so we only fetch once across mounts
let homeCitiesCache = null;
async function fetchCitiesForHome() {
  if (homeCitiesCache) return homeCitiesCache;
  try {
    const { data } = await api.get('/routes');
    const citySet = new Set();
    data.forEach(r => {
      if (r.source_city) citySet.add(r.source_city);
      if (r.destination_city) citySet.add(r.destination_city);
    });
    homeCitiesCache = [...citySet].sort();
    return homeCitiesCache;
  } catch { return []; }
}

function HeroCityInput({ label, placeholder, value, onValueChange }) {
  const [cities, setCities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hlIdx, setHlIdx] = useState(-1);
  const wrapRef = useRef(null);

  useEffect(() => { fetchCitiesForHome().then(setCities); }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    onValueChange(val);
    const list = val.trim()
      ? cities.filter(c => c.toLowerCase().includes(val.toLowerCase()))
      : cities;
    setFiltered(list);
    setIsOpen(list.length > 0);
    setHlIdx(-1);
  };

  const handleFocus = () => {
    const list = value.trim()
      ? cities.filter(c => c.toLowerCase().includes(value.toLowerCase()))
      : cities;
    setFiltered(list);
    setIsOpen(list.length > 0);
  };

  const handleSelect = (city) => { onValueChange(city); setIsOpen(false); setHlIdx(-1); };

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setHlIdx(p => (p < filtered.length - 1 ? p + 1 : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHlIdx(p => (p > 0 ? p - 1 : filtered.length - 1)); }
    else if (e.key === 'Enter' && hlIdx >= 0) { e.preventDefault(); handleSelect(filtered[hlIdx]); }
    else if (e.key === 'Escape') setIsOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative flex items-center bg-surface-container-high/40 rounded-[1.8rem] px-6 py-4">
      <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center mr-4 text-primary shrink-0">
        <MapPin size={16} strokeWidth={2.5} />
      </div>
      <div className="flex-grow">
        <label className="block text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mb-0.5">{label}</label>
        <input 
          className="bg-transparent border-none focus:ring-0 w-full p-0 text-on-surface font-bold placeholder:text-outline/60 text-sm" 
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          type="text"
          autoComplete="off"
          spellCheck="false"
        />
      </div>
      {isOpen && filtered.length > 0 && (
        <div className="absolute z-[100] left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-outline-variant/15 overflow-hidden max-h-[220px] overflow-y-auto"
             style={{ animation: 'heroCityDrop 0.2s ease-out' }}
        >
          {filtered.map((city, idx) => {
            const hl = idx === hlIdx;
            const mi = city.toLowerCase().indexOf(value.toLowerCase());
            let display;
            if (value && mi >= 0) {
              display = <>{city.slice(0, mi)}<span className="text-primary font-black">{city.slice(mi, mi + value.length)}</span>{city.slice(mi + value.length)}</>;
            } else { display = city; }
            return (
              <button key={city} type="button"
                className={`w-full text-left px-5 py-3 flex items-center gap-3 text-sm font-semibold transition-colors duration-150 ${hl ? 'bg-primary/8 text-primary' : 'text-on-surface hover:bg-surface-container-high/40'}`}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(city); }}
                onMouseEnter={() => setHlIdx(idx)}
              >
                <MapPin size={14} className={`shrink-0 ${hl ? 'text-primary' : 'text-on-surface-variant/40'}`} />
                {display}
              </button>
            );
          })}
        </div>
      )}
      <style>{`@keyframes heroCityDrop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState({ source: '', destination: '', date: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.source || !search.destination || !search.date) return;
    navigate(`/search?source=${search.source}&destination=${search.destination}&date=${search.date}`);
  };

  const features = [
    { icon: Heart, title: 'Premium Comfort', desc: 'Ergonomic leather seating with extra legroom and personal climate control for every guest.' },
    { icon: Compass, title: 'Real-time Tracking', desc: 'Precision GPS monitoring keeps you informed of your coach\'s exact location and arrival time.' },
    { icon: ShieldCheck, title: 'Secure Payments', desc: 'Bank-grade encryption for every transaction, ensuring your data remains private and protected.' },
  ];

  const popularRoutes = [
    { from: 'Mumbai', to: 'Pune', price: 850, img: 'https://images.unsplash.com/photo-1570160244342-832a84976767?auto=format&fit=crop&q=80&w=800', type: 'Express', color: 'accent' },
    { from: 'Chennai', to: 'Bangalore', price: 1200, img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=800', type: 'Luxury', color: 'secondary' },
    { from: 'Delhi', to: 'Jaipur', price: 950, img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=800', type: 'Express', color: 'accent' }
  ];

  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 text-center">
          <img 
            alt="Voyager Elite Experience" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/30 to-surface"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] font-headline"
            >
              Journey Beyond<br/>
              <span className="text-white/40 italic">Expectations</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed"
            >
              Experience the gold standard of regional travel. Precision scheduling meets uncompromising comfort.
            </motion.p>
          </div>
          
          {/* Floating Search Console */}
          <motion.form 
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-surface-container-lowest/90 backdrop-blur-xl p-3 rounded-[2.5rem] shadow-2xl max-w-5xl mx-auto border border-white/20 flex flex-col md:flex-row gap-2 items-stretch"
          >
            <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-2">
                <HeroCityInput 
                  label="From"
                  placeholder="Origin City"
                  value={search.source}
                  onValueChange={(val) => setSearch({...search, source: val})}
                />
                
                <HeroCityInput
                  label="To"
                  placeholder="Destination"
                  value={search.destination}
                  onValueChange={(val) => setSearch({...search, destination: val})}
                />

                <div className="relative flex items-center bg-surface-container-high/40 rounded-[1.8rem] px-6 py-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center mr-4 text-primary shrink-0">
                    <Clock size={16} strokeWidth={2.5} />
                  </div>
                  <div className="flex-grow">
                    <label className="block text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mb-0.5">Departure</label>
                    <input 
                      className="bg-transparent border-none focus:ring-0 w-full p-0 text-on-surface font-bold placeholder:text-outline/60 text-sm appearance-none" 
                      type="date" 
                      value={search.date}
                      onChange={(e) => setSearch({...search, date: e.target.value})}
                    />
                  </div>
                </div>
            </div>
            
            <Button type="submit" className="md:w-56 h-auto !rounded-[1.8rem] !text-sm !py-5">
              <span>Find Trips</span>
              <ArrowRight size={18} />
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Why Choose Voyager</span>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-6 group text-center"
              >
                <div className="w-16 h-16 bg-surface-container-high/60 rounded-[22px] flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                  <f.icon size={28} />
                </div>
                <div>
                    <h4 className="text-xl font-black text-on-surface font-headline mb-2">{f.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed font-medium opacity-70">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Journeys */}
      <section className="voyager-section bg-surface-container-low/30 relative overflow-hidden">
        <div className="voyager-glow-center opacity-40 shrink-0" />
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 relative z-10">
          <div>
            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Curated Journeys</span>
            <h2 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline">Popular Routes</h2>
          </div>
          <Link to="/search" className="text-primary font-black text-[11px] uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity mb-2">
            Explore all routes <ArrowRight size={14} strokeWidth={3} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
          {popularRoutes.map((route, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={route.from + route.to}
            >
              <Link to={`/search?source=${route.from}&destination=${route.to}`} className="group block bg-surface-container-lowest rounded-[32px] overflow-hidden shadow-sm hover:shadow-diffusion transition-all duration-700">
                <div className="h-72 overflow-hidden relative">
                  <img alt={route.from} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src={route.img} />
                  <div className="absolute top-6 right-6">
                    <Badge variant={route.color}>{route.type}</Badge>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-black text-on-surface font-headline tracking-tight">{route.from} &rarr; {route.to}</h3>
                  </div>
                  <div className="flex items-center text-on-surface-variant text-[11px] font-black uppercase tracking-widest mb-8 opacity-60">
                    <Clock size={14} className="mr-2" />
                    APPROX. 5H 30M DURATION
                  </div>
                  <div className="flex justify-between items-end pt-6 border-t border-outline-variant/30 text-center">
                    <div>
                        <span className="text-on-surface-variant text-[9px] font-black uppercase tracking-widest block mb-1 opacity-50">Starts from</span>
                        <span className="text-2xl font-black text-primary italic">₹{route.price}</span>
                    </div>
                    <Button variant="ghost" className="!px-0 !py-0 group-hover:text-primary">
                        Book Now
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="voyager-section">
        <Card className="!bg-primary relative overflow-hidden !p-12 md:!p-20 group" hover={false}>
            <div className="absolute top-0 right-0 w-[40%] h-full opacity-10 pointer-events-none transition-transform duration-1000 group-hover:scale-110">
                <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                    <path d="M0,50 Q25,0 50,50 T100,50 L100,100 L0,100 Z" />
                </svg>
            </div>
            
            <div className="relative z-10 max-w-2xl text-center">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight font-headline">
                    Unlock exclusive<br/>travel offers
                </h2>
                <p className="text-white/70 text-lg mb-12 font-medium">
                    Join the Voyager inner circle and receive first access to new routes, luxury fleet updates, and member-only pricing.
                </p>
                
                <form className="flex flex-col sm:flex-row gap-4 max-w-md">
                    <input 
                        className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 flex-grow font-bold backdrop-blur-md" 
                        placeholder="Your email address" 
                        type="email" 
                    />
                    <Button variant="dark" className="bg-white text-primary !rounded-2xl shrink-0 font-black">
                        Join Now
                    </Button>
                </form>
            </div>
        </Card>
      </section>
    </div>
  );
}
