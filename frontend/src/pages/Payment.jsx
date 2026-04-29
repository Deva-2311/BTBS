import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CreditCard, Smartphone, Landmark, Lock, CheckCircle, ArrowLeft, Wallet, Info, Zap, MapPin, Banknote } from 'lucide-react';
import api from '../services/api';
import { Card, Button, Badge, Input, PriceSummary } from '../components/ui';

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { schedule, selected, passengers, contact, totalFare } = state || {};

  const [method, setMethod] = useState('Card');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = async () => {
    setProcessing(true);
    try {
      // Strip UI-only fields (seat_id, seat_number) and coerce age to integer
      // before sending — NestJS ValidationPipe rejects any undeclared fields
      // (forbidNonWhitelisted: true) and requires age to be a number, not a string.
      const cleanPassengers = passengers.map(({ name, age, gender, id_type, id_number }) => ({
        name,
        age:      parseInt(age, 10),
        gender,
        id_type,
        id_number,
      }));

      const { data: booking } = await api.post('/bookings', {
        schedule_id: schedule.schedule_id,
        // total_amount is omitted — backend calculates it from route fare × multiplier
        seat_ids:    selected.map(s => s.seat_id),
        passengers:  cleanPassengers,
      });

      await api.post('/payments', {
        booking_id:     booking.booking_id,
        // amount is intentionally omitted — backend reads it from the booking record
        payment_method: method,
      });
      
      setSuccess(true);
      setTimeout(() => {
        navigate(`/confirmation/${booking.booking_id}`, { state: { booking, payment: { transaction_id: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase() } } });
      }, 2000);
    } catch (err) {
      alert('Payment failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setProcessing(false);
    }
  };

  if (!state) return (
    <div className="flex-grow pt-40 container flex justify-center">
        <Card className="text-center !p-16 max-w-lg !rounded-[2.5rem]">
            <div className="w-20 h-20 bg-error-container/10 rounded-full flex items-center justify-center mx-auto mb-8 text-error">
                <Info size={40} />
            </div>
            <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Session Expired</h2>
            <p className="text-on-surface-variant font-medium mb-10 opacity-70">Payment session has timed out. Please restart the checkout.</p>
            <Button variant="primary" onClick={() => navigate('/search')} className="mx-auto">Return to Search</Button>
        </Card>
    </div>
  );

  if (success) {
      return (
          <div className="flex-grow pt-40 px-6 text-center bg-surface min-h-screen relative overflow-hidden">
              <div className="voyager-glow-center opacity-60" />
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 10 }} className="relative z-10">
                  <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg shadow-emerald-500/20">
                    <CheckCircle size={48} className="text-white" />
                  </div>
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter text-on-surface relative z-10">Payment <span className="text-primary italic">Successful</span></h1>
              <p className="text-on-surface-variant font-medium text-xl mt-8 opacity-60 relative z-10">Your elite journey is confirmed. Redirecting to your e-ticket...</p>
          </div>
      );
  }

  const methods = [
      { id: 'Card', label: 'Cards', icon: CreditCard },
      { id: 'UPI', label: 'UPI', icon: Smartphone },
      { id: 'NetBanking', label: 'Net Banking', icon: Landmark },
      { id: 'Wallet', label: 'Wallet', icon: Wallet },
      { id: 'Cash', label: 'Pay by Cash', icon: Banknote }
  ];

  return (
    <div className="flex-grow pt-32 bg-surface min-h-screen relative overflow-hidden pb-24">
        <div className="voyager-glow-top opacity-30" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="mb-12">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3 block">Step 04 — Secure Terminal</span>
                <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter font-headline mb-4">
                    Secure <span className="text-primary italic">Checkout</span>
                </h1>
                <p className="text-on-surface-variant font-medium opacity-60">
                    Complete your reservation with our elite encrypted payment gateway.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start pb-20">
                {/* Left: Payment Method Selection */}
                <div className="space-y-10">
                    {/* Method Tabs */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {methods.map(m => (
                            <button 
                                key={m.id}
                                onClick={() => setMethod(m.id)}
                                className={`p-6 rounded-[2rem] border-2 transition-all duration-500 flex flex-col items-center gap-4 ${
                                    method === m.id 
                                    ? 'bg-surface-container-lowest border-primary shadow-diffusion' 
                                    : 'bg-surface-container-low border-transparent text-on-surface-variant opacity-60 hover:opacity-100 hover:bg-surface-container-high'
                                }`}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                                    method === m.id ? 'bg-primary/5 text-primary' : 'bg-surface-container-lowest text-on-surface-variant opacity-50'
                                }`}>
                                    <m.icon size={24} strokeWidth={2.5} />
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${method === m.id ? 'text-on-surface' : 'text-on-surface-variant'}`}>{m.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Dynamic Form Area */}
                    <Card className="!p-12 !rounded-[3rem] bg-surface-container-lowest shadow-sm border border-outline-variant/10" hover={false}>
                        <AnimatePresence mode="wait">
                            {method === 'Card' ? (
                                <motion.div 
                                    key="cards" 
                                    initial={{ opacity: 0, x: -10 }} 
                                    animate={{ opacity: 1, x: 0 }} 
                                    exit={{ opacity: 0, x: 10 }}
                                    className="space-y-10"
                                >
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xl font-black font-headline text-on-surface">Credit or Debit Card</h3>
                                        <div className="flex gap-2 grayscale opacity-40">
                                            <div className="w-10 h-6 bg-surface-container-high rounded" />
                                            <div className="w-10 h-6 bg-surface-container-high rounded" />
                                        </div>
                                    </div>
                                    
                                    <Input label="Cardholder Name" placeholder="e.g. Johnathan Doe" required />
                                    <Input label="Card Number" placeholder="0000 0000 0000 0000" icon={Lock} required />
                                    
                                    <div className="grid grid-cols-2 gap-6">
                                        <Input label="Expiry Date" placeholder="MM/YY" required />
                                        <Input label="CVV" placeholder="***" icon={Info} required />
                                    </div>

                                    <div className="pt-6 border-t border-outline-variant/30 flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                            <ShieldCheck size={14} strokeWidth={3} />
                                        </div>
                                        <p className="text-[10px] font-bold text-on-surface-variant opacity-50 leading-relaxed italic">
                                            Your card information is encrypted using bank-level SSL technology. We do not store your full CVV or card PIN.
                                        </p>
                                    </div>
                                </motion.div>
                            ) : method === 'Cash' ? (
                                <motion.div 
                                    key="cash" 
                                    initial={{ opacity: 0, y: 10 }} 
                                    animate={{ opacity: 1, y: 0 }} 
                                    className="py-16 text-center"
                                >
                                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary relative">
                                        <Banknote size={48} />
                                        <div className="absolute -top-1 -right-1 w-8 h-8 bg-surface-container-lowest rounded-full flex items-center justify-center border border-primary/20 bg-primary/5">
                                            <Zap size={14} className="text-primary" />
                                        </div>
                                    </div>
                                    <h3 className="text-3xl font-black font-headline text-on-surface mb-3 uppercase tracking-tighter">Agent Assisted <span className="text-primary italic">Cash Transfer</span></h3>
                                    <p className="text-on-surface-variant font-medium opacity-60 max-w-md mx-auto leading-relaxed">
                                        Please collect payment from the customer in cash. This transaction will be recorded under your agent terminal ID and confirmed instantly.
                                    </p>
                                    <div className="mt-10 flex justify-center gap-3">
                                        <Badge variant="primary" className="!px-6">Terminal ID: BTBS-AG-2311</Badge>
                                        <Badge className="bg-surface-container-high text-on-surface !px-6">Instant Checkout</Badge>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="other" 
                                    initial={{ opacity: 0, y: 10 }} 
                                    animate={{ opacity: 1, y: 0 }} 
                                    className="py-20 text-center"
                                >
                                    <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
                                        <Smartphone size={40} />
                                    </div>
                                    <h3 className="text-2xl font-black font-headline text-on-surface mb-2">Proceed with {methods.find(m => m.id === method)?.label || method}</h3>
                                    <p className="text-on-surface-variant font-medium opacity-60">You will be redirected to the secure gateway for authentication.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Card>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-12 pt-6 opacity-30 grayscale hover:grayscale-0 hover:opacity-60 transition-all duration-700">
                        <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest">
                            <ShieldCheck size={16} /> PCI DSS COMPLIANT
                        </div>
                        <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest">
                            <Lock size={16} /> NORTON SECURED
                        </div>
                        <div className="flex items-center gap-2 font-black text-[9px] uppercase tracking-widest">
                            <Info size={16} /> ISO 27001 CERTIFIED
                        </div>
                    </div>
                </div>

                {/* Right Area: Booking Summary */}
                <aside className="space-y-8 sticky top-32">
                    <Card className="!p-10 !rounded-[2.5rem] shadow-diffusion border-none" hover={false}>
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-10 opacity-70">Booking Summary</h3>
                        
                        <div className="space-y-8 mb-12">
                             <div className="flex items-start gap-5">
                                <div className="p-3 bg-primary/5 rounded-xl text-primary shrink-0 relative">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary absolute top-0 right-0 animate-ping" />
                                    <Zap size={18} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Departure</div>
                                    <div className="text-sm font-black text-on-surface leading-tight">{schedule.route.source_city}</div>
                                    <div className="text-[10px] font-bold text-primary mt-0.5">{schedule.departure_time} • {new Date(schedule.travel_date || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-5">
                                <div className="p-3 bg-primary/5 rounded-xl text-primary shrink-0">
                                    <MapPin size={18} strokeWidth={2.5} />
                                </div>
                                <div className="flex-grow">
                                    <div className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Arrival</div>
                                    <div className="text-sm font-black text-on-surface leading-tight">{schedule.route.destination_city}</div>
                                    <div className="text-[10px] font-bold text-primary mt-0.5">Primary Transit Hub</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-10 pt-8 border-t border-outline-variant/30">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">
                                <span>Travelers</span>
                                <span>{selected.length} PERSONS</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">
                                <span>Seats</span>
                                <span>{selected.map(s => s.seat_number).join(', ')}</span>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-end mb-12">
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 mb-1">Total Amount</div>
                                <div className="text-4xl font-black text-primary tracking-tighter italic leading-none">₹{totalFare.toFixed(2)}</div>
                            </div>
                        </div>

                        <Button 
                            variant="primary" 
                            className="w-full !rounded-[1.5rem] !py-5"
                            loading={processing}
                            onClick={handlePayment}
                        >
                            <ShieldCheck size={18} strokeWidth={3} />
                            <span>Confirm Payment</span>
                        </Button>
                        
                        <div className="mt-8 text-center text-[9px] font-bold text-on-surface-variant opacity-40 leading-relaxed">
                            By clicking "Confirm Payment", you agree to Voyager's <span className="underline">Terms of Service</span> and <span className="underline">Cancellation Policy</span>.
                        </div>
                    </Card>

                    <div className="bg-surface-container-low/40 !p-8 !rounded-[2.5rem] flex items-center gap-6 border border-outline-variant/10 group cursor-pointer hover:bg-surface-container-low transition-all">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                            <Info size={24} />
                        </div>
                        <div>
                            <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-50 mb-1">Need Help?</div>
                            <div className="text-xs font-black text-on-surface">Contact Elite Support</div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </div>
  );
}
