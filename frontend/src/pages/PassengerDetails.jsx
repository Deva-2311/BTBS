import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, ArrowLeft, CreditCard, ChevronRight, Info, MapPin, Zap, ArrowRight } from 'lucide-react';
import { Card, Button, Input, Badge, PriceSummary } from '../components/ui';

export default function PassengerDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { schedule, selected, totalFare } = state || {};
  const fare = totalFare / (selected?.length || 1);

  const [passengers, setPassengers] = useState(
    selected?.map((s) => ({
      seat_id: s.seat_id,
      seat_number: s.seat_number,
      name: '',
      age: '',
      gender: 'Male',
      id_type: 'Passport',
      id_number: ''
    })) || []
  );

  const [contact, setContact] = useState({ email: '', phone: '' });

  const updatePassenger = (index, field, value) => {
    const next = [...passengers];
    next[index][field] = value;
    setPassengers(next);
  };

  const proceed = (e) => {
    e.preventDefault();
    navigate('/payment', {
      state: { schedule, selected, passengers, contact, totalFare },
    });
  };

  if (!state) return (
    <div className="flex-grow pt-40 container flex justify-center">
        <Card className="text-center !p-16 max-w-lg !rounded-[2.5rem]">
            <div className="w-20 h-20 bg-error-container/10 rounded-full flex items-center justify-center mx-auto mb-8 text-error">
                <Info size={40} />
            </div>
            <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Session Expired</h2>
            <p className="text-on-surface-variant font-medium mb-10 opacity-70">Please restart your booking journey.</p>
            <Button variant="primary" onClick={() => navigate('/search')} className="mx-auto">Back to Search</Button>
        </Card>
    </div>
  );

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="mb-12">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Step 03 — Final Information</span>
                <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline mb-4">
                    Guest <span className="text-primary italic">Information</span>
                </h1>
                <p className="text-on-surface-variant font-medium opacity-60">
                    Please provide the details for all guests as they appear on their government-issued identification.
                </p>
            </div>

            <form onSubmit={proceed} className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start pb-20">
                {/* Left: Passenger Forms */}
                <div className="space-y-12">
                    {passengers.map((p, i) => (
                        <Card key={p.seat_id} className="!p-10 !rounded-[2.5rem] bg-surface-container-lowest shadow-sm border border-outline-variant/10" hover={false}>
                            <div className="flex justify-between items-center mb-10 pb-6 border-b border-outline-variant/30">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                                        <User size={24} strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black font-headline text-on-surface leading-tight tracking-tight">Passenger {i + 1}</h3>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50 mt-1">SEAT {p.seat_number} • WINDOW</div>
                                    </div>
                                </div>
                                <Badge variant="accent" className="!bg-primary/5 !text-primary border-none">Selected</Badge>
                            </div>

                            <div className="space-y-8">
                                <Input 
                                    label="Full Legal Name" 
                                    placeholder="e.g. Alexander Hamilton"
                                    value={p.name}
                                    onChange={(e) => updatePassenger(i, 'name', e.target.value)}
                                    required
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input 
                                        label="Age" 
                                        type="number" 
                                        placeholder="25"
                                        value={p.age}
                                        onChange={(e) => updatePassenger(i, 'age', e.target.value)}
                                        required
                                    />
                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">Gender</label>
                                        <select 
                                            className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none"
                                            value={p.gender}
                                            onChange={(e) => updatePassenger(i, 'gender', e.target.value)}
                                        >
                                            <option>Male</option>
                                            <option>Female</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="mb-5">
                                        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">ID Type</label>
                                        <select 
                                            className="w-full bg-surface-container-high/60 rounded-2xl px-5 py-4 border-none text-on-surface font-semibold focus:ring-2 focus:ring-primary/10 transition-all text-sm appearance-none"
                                            value={p.id_type}
                                            onChange={(e) => updatePassenger(i, 'id_type', e.target.value)}
                                        >
                                            <option>Passport</option>
                                            <option>National ID</option>
                                            <option>Driver's License</option>
                                        </select>
                                    </div>
                                    <Input 
                                        label="ID Number" 
                                        placeholder="AB123456"
                                        value={p.id_number}
                                        onChange={(e) => updatePassenger(i, 'id_number', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </Card>
                    ))}

                    <Card className="!p-10 !rounded-[2.5rem] bg-surface-container-low/40 border border-outline-variant/10 shadow-none" hover={false}>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8 opacity-70">Contact Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Input 
                                label="Email Address" 
                                icon={Mail}
                                placeholder="ticket@voyager.com"
                                value={contact.email}
                                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                                required
                            />
                            <Input 
                                label="Mobile Number" 
                                placeholder="+91 98765 43210"
                                value={contact.phone}
                                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                                required
                            />
                        </div>
                    </Card>
                </div>

                {/* Right Area: Trip Summary */}
                <aside className="space-y-8 sticky top-32">
                    <Card className="!p-0 !rounded-[2.5rem] shadow-diffusion border-none overflow-hidden" hover={false}>
                        <div className="h-32 bg-primary relative">
                            <img className="w-full h-full object-cover opacity-40" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800" />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
                            <div className="absolute top-6 left-6">
                                <Badge variant="accent" className="!bg-white/10 !text-white border-none">Voyager Elite</Badge>
                            </div>
                        </div>

                        <div className="p-10">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-2xl font-black font-headline text-on-surface tracking-tight leading-none group">
                                    {schedule.route.source_city} &rarr; {schedule.route.destination_city}
                                </h3>
                            </div>
                            
                            <div className="space-y-6 mb-10">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50">Travelers</span>
                                    <span className="text-sm font-black text-on-surface">{selected.length} Guests</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50">Seats</span>
                                    <span className="text-sm font-black text-primary">{selected.map(s => s.seat_number).join(', ')}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-50">Fare</span>
                                    <span className="text-sm font-black text-on-surface">₹{fare.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-end mb-10">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Total Amount</div>
                                    <div className="text-4xl font-black text-primary tracking-tighter italic leading-none">₹{totalFare.toFixed(2)}</div>
                                </div>
                            </div>

                            <Button variant="primary" type="submit" className="w-full !rounded-[1.5rem] !py-5">
                                <span>Proceed to Payment</span>
                                <ArrowRight size={18} strokeWidth={3} />
                            </Button>
                        </div>
                    </Card>

                    <div className="bg-surface-container-high/40 p-8 rounded-[2rem] flex items-start gap-4 border border-outline-variant/10">
                        <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0 transition-transform group-hover:scale-110">
                            <Zap size={18} strokeWidth={2.5} />
                        </div>
                        <p className="text-[10px] font-bold text-on-surface-variant opacity-60 leading-relaxed">
                            Your data is encrypted and handled according to elite privacy standards, ensuring a secure and confidential booking experience.
                        </p>
                    </div>
                </aside>
            </form>
        </div>
    </div>
  );
}
