import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, UserPlus, ShieldAlert, ArrowRight, Fingerprint } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input, Badge } from '../components/ui';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const identifier = form.identifier.trim();
    const password = form.password;

    try {
      // Determine if the identifier looks like an email
      const isEmail = identifier.includes('@');

      if (isEmail) {
        // Try user login with email
        const { data } = await api.post('/auth/login', { email: identifier, password });
        login(data);
        navigate('/search');
      } else {
        // Try admin login with username
        const { data } = await api.post('/auth/admin-login', { username: identifier, password });
        login(data);
        navigate('/admin/dashboard');
      }
    } catch (firstErr) {
      // If the first attempt failed, try the other endpoint as fallback
      try {
        const isEmail = identifier.includes('@');
        if (isEmail) {
          // Email failed as user, try as admin (admin might have email-like username)
          const { data } = await api.post('/auth/admin-login', { username: identifier, password });
          login(data);
          navigate('/admin/dashboard');
        } else {
          // Username failed as admin, try as user email (unlikely but covers edge cases)
          const { data } = await api.post('/auth/login', { email: identifier, password });
          login(data);
          navigate('/search');
        }
      } catch (secondErr) {
        setError('Invalid credentials. Please check your identifier and password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-surface flex items-center justify-center px-6 relative overflow-hidden" style={{ paddingTop: '96px' }}>
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[460px] z-10"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Badge variant="primary" className="mb-3">Secure Gateway</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-on-surface mb-1.5">
              Personnel <span className="text-primary italic">Login</span>
            </h1>
            <p className="text-on-surface-variant text-sm font-medium">
              Authenticate with your credentials to access the system.
            </p>
          </motion.div>
        </div>

        {/* Login Card */}
        <Card className="!p-6 sm:!p-8" hover={false}>
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-error/10 border border-error/20 text-error p-3 rounded-xl mb-5 flex items-center gap-3 text-xs font-bold">
                  <ShieldAlert size={16} />
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={submit} className="flex flex-col gap-5">
            <Input 
              label="Identifier (Email or Admin ID)"
              name="identifier"
              type="text"
              icon={Fingerprint}
              placeholder="commander@voyager.com or admin_id"
              value={form.identifier}
              onChange={change}
              required
            />
            
            <div className="relative">
              <Input 
                label="Security Key"
                name="password"
                type="password"
                icon={Lock}
                placeholder="••••••••"
                value={form.password}
                onChange={change}
                required
              />
              <Link to="/forgot-password" title="Recover access" className="absolute top-[-2px] right-4 text-[10px] font-black uppercase tracking-tighter text-primary/60 hover:text-primary transition-colors">
                Lost Key?
              </Link>
            </div>

            <Button 
                variant="primary" 
                type="submit" 
                className="w-full mt-2 h-12 text-sm"
                loading={loading}
            >
              {!loading && (
                <>
                  Initiate Session
                  <ArrowRight size={16} className="ml-2" />
                </>
              )}
              {loading ? 'Authenticating...' : ''}
            </Button>
          </form>

          {/* Compact role hint */}
          <div className="mt-5 px-3 py-2.5 bg-surface-container-high/30 rounded-lg border border-outline-variant/15 flex items-center gap-2.5">
            <Fingerprint size={14} className="text-primary shrink-0" />
            <p className="text-[10px] text-on-surface-variant/70 leading-snug">
              Use your <span className="font-bold text-on-surface">email</span> for user access or <span className="font-bold text-on-surface">admin ID</span> for admin access.
            </p>
          </div>

          <div className="mt-5 text-center">
            <p className="text-on-surface-variant text-xs font-medium">
              New to the fleet? <Link to="/register" className="text-primary font-bold hover:underline underline-offset-4 transition-all inline-flex items-center gap-1 group">
                Apply for Commission <UserPlus size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="mt-5 text-center text-[9px] font-bold uppercase tracking-[0.3em] text-on-surface-variant/25">
          © 2024 Voyager Elite Command • v4.2.1
        </p>
      </motion.div>
    </div>
  );
}
