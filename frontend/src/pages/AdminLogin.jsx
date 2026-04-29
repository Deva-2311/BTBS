import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Lock, Terminal, ArrowRight, Info } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Badge, Logo } from '../components/ui';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/admin-login', form);
      login(data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[440px] z-10"
      >
        <div className="text-center mb-8">
          <Logo size="md" className="justify-center mb-8" />
          <Badge variant="accent" className="mb-3">Level 4 Authorization Required</Badge>
          <h1 className="text-3xl font-black tracking-tight text-on-surface">Command Center</h1>
          <p className="text-on-surface-variant text-sm mt-2 font-medium uppercase tracking-wider opacity-60">
            Internal Administration Terminal
          </p>
        </div>

        <Card className="!p-8 border border-primary/10" hover={false}>
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-error/10 border border-error/20 text-error p-3 rounded-lg mb-6 flex items-center gap-2 text-xs font-bold"
              >
                <ShieldCheck size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={submit} className="flex flex-col gap-5">
            <Input 
              label="Personnel ID"
              name="username"
              icon={Terminal}
              placeholder="admin_id"
              value={form.username}
              onChange={change}
              required
            />
            
            <Input 
              label="Access Code"
              name="password"
              type="password"
              icon={Lock}
              placeholder="••••••••"
              value={form.password}
              onChange={change}
              required
            />

            <Button 
                variant="primary" 
                type="submit" 
                className="w-full mt-2 h-12 rounded-lg"
                loading={loading}
            >
              {!loading && (
                <>
                  Authenticate Access
                  <ArrowRight size={16} className="ml-2" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 p-4 bg-surface-container-high/50 rounded-xl border border-outline-variant/30">
            <div className="flex gap-3">
              <Info size={16} className="text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Standard Credentials</p>
                <code className="text-[11px] text-primary font-mono bg-primary/5 px-1 py-0.5 rounded">
                  admin / Admin@123
                </code>
              </div>
            </div>
          </div>
        </Card>

        <div className="mt-8 text-center">
            <Link to="/login" className="text-xs font-bold text-on-surface-variant/40 hover:text-primary transition-colors uppercase tracking-widest">
              Return to Public Portal
            </Link>
        </div>
      </motion.div>
    </div>
  );
}
