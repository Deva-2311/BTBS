import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Search, ArrowRightLeft } from 'lucide-react';
import { Card, Button, Input, Badge, Logo } from '../components/ui';
import CityAutocomplete from '../components/ui/CityAutocomplete';

export default function SearchBuses() {
  const tomorrow  = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  const [source, setSource] = useState('');
  const [dest, setDest]     = useState('');
  const [date, setDate]     = useState(defaultDate);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (source && dest && date) {
      navigate(`/buses?source=${source}&destination=${dest}&date=${date}`);
    }
  };

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="voyager-glow-top opacity-50 shrink-0" />
        <div className="voyager-glow-bottom opacity-50 shrink-0" />
        
        <div className="voyager-section w-full max-w-5xl mx-auto relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-center mb-20 text-center">
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Travel Planner</span>
                    <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter leading-none font-headline mb-6">
                        Where are you<br/><span className="text-primary italic">heading?</span>
                    </h1>
                    <p className="text-on-surface-variant text-lg font-medium opacity-60 max-w-xl mx-auto">
                        Discover premium routes and reliable schedules across the Voyager fleet.
                    </p>
                </div>

                <Card className="!p-10 md:!p-16 max-w-4xl mx-auto !rounded-[2.5rem]" hover={false}>
                    <form onSubmit={handleSearch}>
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end mb-10 relative">
                            <CityAutocomplete 
                                label="Origin" 
                                placeholder="Departure City" 
                                value={source}
                                onChange={(val) => setSource(val)}
                                required
                            />
                            
                            <div className="flex justify-center pb-8 md:pb-6">
                                <motion.div 
                                    whileHover={{ rotate: 180, scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-14 h-14 bg-surface-container-high/60 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer border border-outline-variant/30 text-primary z-20 shadow-sm transition-colors hover:bg-primary hover:text-white"
                                    onClick={() => {
                                        const temp = source;
                                        setSource(dest);
                                        setDest(temp);
                                    }}
                                >
                                    <ArrowRightLeft size={20} strokeWidth={2.5} />
                                </motion.div>
                            </div>

                            <CityAutocomplete 
                                label="Destination" 
                                placeholder="Arrival City" 
                                value={dest}
                                onChange={(val) => setDest(val)}
                                required
                            />
                        </div>

                        <div className="flex flex-col md:flex-row gap-6 items-end">
                            <div className="flex-grow">
                                <Input 
                                    label="Travel Date" 
                                    icon={Calendar} 
                                    type="date" 
                                    min={defaultDate}
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                />
                            </div>

                            <Button variant="primary" type="submit" className="w-full md:w-64 h-auto !py-5 !rounded-2xl">
                                <span>Search Schedules</span>
                                <Search size={18} strokeWidth={3} />
                            </Button>
                        </div>
                    </form>
                </Card>

                <div className="flex flex-col items-center mt-20 text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6 opacity-40">Quick Selections</span>
                    <div className="flex flex-wrap gap-4 justify-center">
                        {['Mumbai', 'Pune', 'Chennai', 'Bangalore', 'Delhi', 'Jaipur'].map(city => (
                            <Badge 
                                key={city} 
                                variant={source === city ? 'primary' : 'outline'} 
                                className="cursor-pointer transition-all hover:border-primary/50 !px-6 !py-2.5" 
                                onClick={() => setSource(city)}
                            >
                                {city}
                            </Badge>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    </div>
  );
}
