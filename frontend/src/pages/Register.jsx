import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Lock, Calendar, MapPin, UserPlus, LogIn, ShieldCheck, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Badge, Logo } from '../components/ui';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ 
    full_name: '', email: '', phone: '', password: '', 
    gender: 'Male', date_of_birth: '', address: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      login(data);
      navigate('/search');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please attempt again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[720px] z-10"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-6"
          >
            <Logo size="md" />
          </motion.div>
          
          <Badge variant="primary" className="mb-4">Commission Application</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-3">
            Join the <span className="text-primary italic">Elite Fleet</span>
          </h1>
          <p className="text-on-surface-variant font-medium">
            Create your voyager profile for priority travel and fleet access.
          </p>
        </div>

        <Card className="!p-8 sm:!p-12 border border-outline-variant/10" hover={false}>
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-error/10 border border-error/20 text-error p-4 rounded-xl mb-8 flex items-center gap-3 text-sm font-bold">
                  <ShieldCheck size={18} />
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={submit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                <div className="md:col-span-2">
                    <Input 
                        label="Full Legal Name"
                        name="full_name"
                        icon={User}
                        placeholder="Commander John Doe"
                        value={form.full_name}
                        onChange={change}
                        required
                    />
                </div>
                
                <Input 
                    label="Fleet Email (@)"
                    name="email"
                    type="email"
                    icon={Mail}
                    placeholder="john@voyager.com"
                    value={form.email}
                    onChange={change}
                    required
                />
                
                <Input 
                    label="Comm Channel (Phone)"
                    name="phone"
                    type="tel"
                    icon={Phone}
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={change}
                    required
                />
                
                <div className="md:col-span-2">
                    <Input 
                        label="Secure Access Key (Password)"
                        name="password"
                        type="password"
                        icon={Lock}
                        placeholder="Minimum 8 characters"
                        value={form.password}
                        onChange={change}
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-xs uppercase tracking-widest text-on-surface-variant font-bold px-4 mb-3">Gender Specification</label>
                    <div className="flex gap-2 p-1 bg-surface-container-high rounded-xl">
                        {['Male', 'Female', 'Other'].map(g => (
                            <label key={g} className={`flex-1 py-2.5 rounded-lg text-center cursor-pointer text-xs font-bold transition-all ${
                                form.gender === g 
                                    ? 'bg-primary text-on-primary shadow-sm' 
                                    : 'text-on-surface-variant hover:bg-surface-container'
                            }`}>
                                <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={change} className="hidden" />
                                {g}
                            </label>
                        ))}
                    </div>
                </div>

                <Input 
                    label="Temporal Origin (DOB)"
                    name="date_of_birth"
                    type="date"
                    icon={Calendar}
                    value={form.date_of_birth}
                    onChange={change}
                />

                <div className="md:col-span-2">
                    <Input 
                        label="Primary Deployment Base (Address)"
                        name="address"
                        icon={MapPin}
                        placeholder="123 Voyager Plaza, Sector 7"
                        value={form.address}
                        onChange={change}
                    />
                </div>
            </div>

            <Button 
                variant="primary" 
                type="submit" 
                className="w-full mt-8 h-14 text-base rounded-xl"
                loading={loading}
            >
              {!loading && (
                <>
                  Confirm Commission
                  <ArrowRight size={18} className="ml-2" />
                </>
              )}
              {loading ? 'Processing Registry...' : ''}
            </Button>
          </form>

          <div className="mt-10 text-center flex flex-col gap-6">
            <p className="text-on-surface-variant text-sm font-medium">
              Already enlisted? <Link to="/login" className="text-primary font-bold hover:underline underline-offset-4 transition-all inline-flex items-center gap-1 group">
                Re-authenticate <LogIn size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </p>
            
            <div className="flex items-center justify-center gap-2 opacity-30">
                <ShieldCheck size={14} className="text-on-surface" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Quantum Security Protocol Active</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
